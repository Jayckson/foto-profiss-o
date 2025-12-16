import { GoogleGenAI } from "@google/genai";

// Using Nano Banana (gemini-2.5-flash-image) as requested
const MODEL_NAME = 'gemini-2.5-flash-image';

export const generateProfessionImage = async (
  base64Image: string, 
  profession: string
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Clean base64 string if it contains metadata header
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    // Prompt ajustado para garantir estilo moderno, evitar estética retrô e usar padrões brasileiros de vestimenta
    const prompt = `Crie uma fotografia profissional, moderna e ultrarrealista. Transforme a pessoa desta imagem para que aparente ter 25 anos de idade, vestida como um(a) ${profession} (utilizando uniformes e vestimentas típicas de profissionais no Brasil) em um ambiente de trabalho moderno e realista. A imagem deve ter qualidade 8k, foco nítido, iluminação de estúdio e cores vivas. NÃO use estilo retrô, vintage, pixel art, filtros antigos ou granulado. A imagem deve parecer uma foto digital contemporânea de alta qualidade, mantendo as características faciais da pessoa.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { 
            inlineData: { 
              mimeType: 'image/jpeg', 
              data: cleanBase64 
            } 
          },
          { text: prompt }
        ]
      }
    });

    // Parse response to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("Nenhum conteúdo gerado.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/jpeg;base64,${part.inlineData.data}`;
      }
    }
    
    // Sometimes the model might refuse and return text
    const textPart = parts.find(p => p.text);
    if (textPart) {
      throw new Error(`O modelo retornou texto em vez de imagem: ${textPart.text}`);
    }

    throw new Error("Não foi possível gerar a imagem. Tente novamente.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Falha ao conectar com o serviço de IA.");
  }
};
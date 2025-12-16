import React, { useState } from 'react';
import { Camera, Download, RefreshCw, Zap } from 'lucide-react';
import RetroCard from './components/RetroCard';
import RetroInput from './components/RetroInput';
import RetroButton from './components/RetroButton';
import ImageUploader from './components/ImageUploader';
import { generateProfessionImage } from './services/geminiService';
import { LoadingState } from './types';

function App() {
  const [profession, setProfession] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleGenerate = async () => {
    if (!selectedImage || !profession) {
      setErrorMessage("Por favor, preencha a profissão e selecione uma foto.");
      return;
    }

    setLoadingState(LoadingState.LOADING);
    setErrorMessage('');
    setGeneratedImage(null);

    try {
      const resultImage = await generateProfessionImage(selectedImage, profession);
      setGeneratedImage(resultImage);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error: any) {
      setLoadingState(LoadingState.ERROR);
      setErrorMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `foto-profissao-${profession.replace(/\s+/g, '-')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setGeneratedImage(null);
    setProfession('');
    setLoadingState(LoadingState.IDLE);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-10 text-center relative w-full">
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] to-[#ff0055] tracking-tighter drop-shadow-[4px_4px_0_rgba(255,0,85,0.5)]">
          FOTO-PROFISSAO 
          <span className="text-sm md:text-xl align-top ml-2 bg-[#ff0055] text-white px-2 py-1 rounded-sm rotate-12 inline-block shadow-lg">v1.0</span>
        </h1>
        <p className="text-[#b45a8f] text-xl mt-2 tracking-widest uppercase">
          // powered by Gemini Nano Banana //
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
        
        {/* Input Section */}
        <RetroCard title="INPUT_DATA.EXE" className="h-full">
          <div className="flex flex-col h-full">
            <RetroInput 
              label="Informe a Profissão Desejada"
              placeholder="Ex: Astronauta, Chef, Médico..."
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              maxLength={50}
            />
            
            <ImageUploader 
              selectedImage={selectedImage} 
              onImageSelect={setSelectedImage} 
            />

            {errorMessage && (
              <div className="bg-red-900 border-l-4 border-red-500 p-4 mb-6 text-red-200 font-mono animate-pulse">
                ERRO: {errorMessage}
              </div>
            )}

            <div className="mt-auto pt-4 flex gap-4">
              <RetroButton 
                onClick={handleGenerate} 
                className="w-full flex justify-center items-center gap-2"
                disabled={!profession || !selectedImage || loadingState === LoadingState.LOADING}
              >
                <Zap size={24} />
                {loadingState === LoadingState.LOADING ? 'PROCESSANDO...' : 'GERAR FOTO'}
              </RetroButton>
            </div>
          </div>
        </RetroCard>

        {/* Output Section */}
        <RetroCard title="OUTPUT_RESULT.JPG" className="h-full min-h-[500px]">
          <div className="flex flex-col h-full items-center justify-center relative bg-[#150a16] border-2 border-dashed border-[#5e3a4b] overflow-hidden">
            
            {loadingState === LoadingState.IDLE && !generatedImage && (
              <div className="text-center text-[#5e3a4b] p-8">
                <div className="text-6xl mb-4 opacity-30">?</div>
                <p className="text-2xl uppercase">Aguardando dados...</p>
              </div>
            )}

            {loadingState === LoadingState.LOADING && (
              <div className="flex flex-col items-center justify-center gap-4 p-8 w-full h-full absolute inset-0 bg-[#150a16] z-10">
                <div className="w-24 h-24 border-8 border-[#2d1b2e] border-t-[#00ffcc] border-r-[#ff0055] rounded-full animate-spin shadow-[0_0_20px_#ff0055]"></div>
                <div className="flex flex-col items-center mt-4">
                  <p className="text-[#00ffcc] text-2xl animate-pulse">GERANDO IMAGEM...</p>
                  <p className="text-[#b45a8f] text-sm mt-2">Aplicando filtros de idade...</p>
                  <p className="text-[#b45a8f] text-sm">Ajustando uniforme...</p>
                </div>
              </div>
            )}

            {generatedImage && (
              <div className="relative w-full h-full flex flex-col">
                <img 
                  src={generatedImage} 
                  alt="Resultado" 
                  className="w-full h-full object-contain bg-black"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent flex gap-4 justify-center">
                   <RetroButton onClick={handleDownload} variant="success" className="flex items-center gap-2">
                    <Download size={20} /> BAIXAR
                  </RetroButton>
                  <RetroButton onClick={handleReset} variant="secondary" className="flex items-center gap-2">
                    <RefreshCw size={20} /> NOVO
                  </RetroButton>
                </div>
              </div>
            )}
          </div>
        </RetroCard>
      </div>

      <div className="mt-12 text-[#5e3a4b] text-sm uppercase text-center">
        <p>© {new Date().getFullYear()} Retro AI Systems. All rights reserved.</p>
        <p>Memory Usage: 64KB OK.</p>
      </div>
    </div>
  );
}

export default App;
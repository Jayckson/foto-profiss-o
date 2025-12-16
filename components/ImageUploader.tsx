import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import RetroButton from './RetroButton';

interface ImageUploaderProps {
  selectedImage: string | null;
  onImageSelect: (base64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedImage, onImageSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col gap-2 mb-6">
      <label className="text-[#00ffcc] text-xl uppercase tracking-wider text-shadow-retro">
        {'>'} Foto Original
      </label>
      
      <div 
        className="border-4 border-dashed border-[#5e3a4b] bg-[#1a0f1a] p-8 text-center cursor-pointer hover:border-[#ff0055] hover:bg-[#251626] transition-all relative min-h-[300px] flex flex-col items-center justify-center group"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        
        {selectedImage ? (
          <div className="relative w-full h-full flex items-center justify-center">
             <img 
              src={selectedImage} 
              alt="Selected" 
              className="max-h-[280px] w-auto border-2 border-[#fff] shadow-lg object-contain"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white text-xl bg-[#ff0055] px-4 py-2">TROCAR FOTO</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 text-[#b45a8f] group-hover:text-[#ff99cc]">
            <Upload size={64} className="animate-pulse" />
            <div className="text-xl uppercase">
              <span className="block">Arraste uma foto aqui</span>
              <span className="text-sm opacity-70">ou clique para selecionar</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;
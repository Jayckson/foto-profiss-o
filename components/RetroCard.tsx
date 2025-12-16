import React from 'react';

interface RetroCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

const RetroCard: React.FC<RetroCardProps> = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-[#2d1b2e] border-4 border-[#ff0055] p-1 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] ${className}`}>
      {title && (
        <div className="bg-[#ff0055] text-white p-2 mb-4 flex justify-between items-center">
          <span className="font-bold text-xl tracking-widest uppercase">{title}</span>
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-white rounded-full"></div>
            <div className="w-3 h-3 bg-white rounded-full"></div>
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      )}
      <div className="p-4 border-2 border-[#5e3a4b] bg-[#1f1220]">
        {children}
      </div>
    </div>
  );
};

export default RetroCard;
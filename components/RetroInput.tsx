import React from 'react';

interface RetroInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const RetroInput: React.FC<RetroInputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 mb-4 w-full">
      <label className="text-[#00ffcc] text-xl uppercase tracking-wider text-shadow-retro">
        {'>'} {label}
      </label>
      <input
        className={`bg-[#1a0f1a] border-2 border-[#b45a8f] text-[#ff0055] p-3 text-xl font-mono focus:outline-none focus:border-[#00ffcc] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5)] placeholder-[#5e3a4b] ${className}`}
        {...props}
      />
    </div>
  );
};

export default RetroInput;
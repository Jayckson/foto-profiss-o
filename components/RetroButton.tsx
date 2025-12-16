import React from 'react';

interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success';
  loading?: boolean;
}

const RetroButton: React.FC<RetroButtonProps> = ({ 
  children, 
  variant = 'primary', 
  loading = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative px-6 py-2 font-bold text-xl uppercase transition-all transform active:translate-y-1 active:shadow-none border-2 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#2d1b2e] disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#ff0055] text-white border-[#ff99cc] shadow-[4px_4px_0px_0px_#990033]",
    secondary: "bg-[#2b2b2b] text-[#00ffcc] border-[#00ffcc] shadow-[4px_4px_0px_0px_#00997a]",
    success: "bg-[#00cc44] text-white border-[#99ffbb] shadow-[4px_4px_0px_0px_#006622]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? 'PROCESSANDO...' : children}
    </button>
  );
};

export default RetroButton;
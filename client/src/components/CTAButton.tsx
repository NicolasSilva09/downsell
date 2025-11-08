import { useState } from 'react';

interface CTAButtonProps {
  onClick?: () => void;
}

export default function CTAButton({ onClick }: CTAButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full max-w-2xl mx-auto py-6 px-8 rounded-md text-xl font-black uppercase tracking-wide text-white relative overflow-hidden group transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, #FF6B35 0%, #FFB347 50%, #FF6B35 100%)',
        backgroundSize: '200% 100%',
        animation: 'pulse-glow 2s ease-in-out infinite',
        boxShadow: isHovered 
          ? '0 0 40px rgba(255, 107, 53, 0.8), 0 0 80px rgba(255, 179, 71, 0.6)' 
          : '0 0 20px rgba(255, 107, 53, 0.5), 0 0 40px rgba(255, 179, 71, 0.3)',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
      }}
      data-testid="button-cta-primary"
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        <span className="text-2xl">💪</span>
        QUERO O PACK ESSENCIAL POR R$5,00
      </span>
      
      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </button>
  );
}

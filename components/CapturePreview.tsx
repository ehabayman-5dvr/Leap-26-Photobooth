import React, { useState, useEffect, useRef } from 'react';
import { CareerData, EraData } from '../types';
import { CyberHudFrame } from './CyberHudFrame';
import { CyberBackground } from './CyberBackground';
import { LordIcon, LORD_ICONS } from './LordIcon';

interface CapturePreviewProps {
  imageSrc: string;
  onRetake: () => void;
  onProceed: () => void;
  era: CareerData | EraData | null;
}

export const CapturePreview: React.FC<CapturePreviewProps> = ({ 
  imageSrc, 
  onRetake, 
  onProceed, 
  era 
}) => {
  const [timeLeft, setTimeLeft] = useState(5);
  const hasProceededRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!hasProceededRef.current) {
            hasProceededRef.current = true;
            onProceed();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onProceed]);

  const handleRetakeClick = () => {
    hasProceededRef.current = true;
    onRetake();
  };

  return (
    <div className="h-full w-full relative overflow-hidden bg-[#040612] flex flex-col items-center justify-between p-2 sm:p-4 select-none">
      {/* Dynamic Cyber Background */}
      <CyberBackground />

      {/* Main Preview Container - Cyber HUD Frame */}
      <div className="relative z-10 w-full flex-grow flex items-center justify-center max-h-[80vh] my-auto animate-scale-in">
        <div className="h-full aspect-[2/3] max-w-full relative flex items-center justify-center">
          <CyberHudFrame className="w-full h-full">
            <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
              <img 
                src={imageSrc} 
                alt="Captured Preview" 
                className="w-full h-full object-cover" 
              />
            </div>
          </CyberHudFrame>
        </div>
      </div>

      {/* Actions Container - Bottom Center */}
      <div className="relative z-20 flex flex-col items-center gap-4 pb-4 md:pb-6 w-full animate-slide-in-bottom">
        {/* Cyber Countdown Indicator */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#080D26]/90 border border-cyan-400/40 backdrop-blur-md shadow-[0_0_25px_rgba(0,229,255,0.3)]">
            {/* Animated Circular Ring with Counter */}
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="rgba(0, 229, 255, 0.2)"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="url(#timer-gradient)"
                  strokeWidth="3"
                  strokeDasharray="94.2"
                  strokeDashoffset={94.2 * (1 - timeLeft / 5)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-linear"
                />
                <defs>
                  <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#D946EF" />
                  </linearGradient>
                </defs>
              </svg>
              <span key={timeLeft} className="text-white font-cyber font-black text-sm animate-ping-number">
                {timeLeft}
              </span>
            </div>
            
            <span className="text-xs md:text-sm font-cyber font-bold tracking-widest text-cyan-200 uppercase">
              Generating in <span className="text-[#00E5FF] font-black">{timeLeft}s</span>
            </span>
          </div>

          {/* Glowing Energy Bar */}
          <div className="w-56 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#00E5FF] via-[#7B2CBF] to-[#D946EF] transition-all duration-1000 ease-linear shadow-[0_0_10px_#00E5FF]"
              style={{ width: `${(timeLeft / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Retake Button - Cyber Glass & Cyan Glow */}
        <div className="flex items-center justify-center w-full max-w-xs px-4">
          <button
            onClick={handleRetakeClick}
            className="group w-full flex items-center justify-center gap-3 px-8 py-3.5 rounded-2xl bg-[#080D26]/85 hover:bg-[#0E1538] text-cyan-300 font-cyber font-bold border border-cyan-500/40 shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] active:scale-95 transition-all duration-200"
          >
            <LordIcon
              src={LORD_ICONS.RELOAD}
              trigger="hover"
              size={24}
              colors="primary:#00e5ff,secondary:#d946ef"
            />
            <span className="text-sm md:text-base uppercase tracking-[0.15em]">Retake Photo</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.94); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slide-in-bottom {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes ping-number {
          0% { transform: scale(1.3); opacity: 0.7; }
          50% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-in-bottom {
          animation: slide-in-bottom 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
        }
        .animate-ping-number {
          animation: ping-number 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

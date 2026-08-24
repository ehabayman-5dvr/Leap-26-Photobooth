import React from 'react';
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
  return (
    <div className="h-full w-full relative overflow-hidden bg-[#040612] flex flex-col items-center justify-between p-4 md:p-6 select-none">
      {/* Dynamic Cyber Background */}
      <CyberBackground />

      {/* Main Preview Container - Cyber HUD Frame */}
      <div className="relative z-10 w-full flex-grow flex items-center justify-center max-h-[70vh] my-auto animate-scale-in">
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
        <div className="flex items-center justify-center gap-6 w-full max-w-md px-4">
          
          {/* Retake Button - Cyber Glass & Cyan Glow with Animated LordIcon */}
          <button
            onClick={onRetake}
            className="group flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#080D26]/85 hover:bg-[#0E1538] text-cyan-300 font-cyber font-bold border border-cyan-500/40 shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] active:scale-95 transition-all duration-200"
          >
            <LordIcon
              src={LORD_ICONS.RELOAD}
              trigger="hover"
              size={26}
              colors="primary:#00e5ff,secondary:#d946ef"
            />
            <span className="text-sm md:text-base uppercase tracking-[0.15em]">Retake</span>
          </button>
          
          {/* Proceed Button - Neon Gradient & Energy Glow with Animated LordIcon */}
          <button
            onClick={onProceed}
            className="group flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#00E5FF] via-[#7B2CBF] to-[#D946EF] text-white font-cyber font-black shadow-[0_0_30px_rgba(0,229,255,0.5),0_0_40px_rgba(217,70,239,0.3)] hover:shadow-[0_0_40px_rgba(0,229,255,0.8),0_0_60px_rgba(217,70,239,0.6)] active:scale-95 transition-all duration-200"
          >
            <span className="text-sm md:text-base uppercase tracking-[0.15em] drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]">Proceed</span>
            <LordIcon
              src={LORD_ICONS.ROCKET}
              trigger="hover"
              size={26}
              colors="primary:#ffffff,secondary:#00e5ff"
            />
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
        .animate-scale-in {
          animation: scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-in-bottom {
          animation: slide-in-bottom 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
        }
      `}</style>
    </div>
  );
};

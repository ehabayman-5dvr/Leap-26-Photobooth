import React from 'react';
import { LordIcon, LORD_ICONS } from './LordIcon';

interface CyberShutterButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isDetecting?: boolean;
}

export const CyberShutterButton: React.FC<CyberShutterButtonProps> = ({
  onClick,
  disabled = false,
  isDetecting = false,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center select-none py-2">
      {/* Orbiting Cyber Glow Particles around the Trigger Button */}
      <div className="absolute pointer-events-none z-10 flex items-center justify-center" style={{ width: '150px', height: '150px' }}>
        
        {/* Particle 1: Cyan / Electric Blue (Clockwise) */}
        <div className="absolute inset-0 flex items-center justify-center animate-orbit-cyan">
          <div className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF,0_0_20px_#00E5FF]" />
        </div>

        {/* Particle 2: Neon Purple / Magenta (Counter-Clockwise, Tilted Orbit) */}
        <div 
          className="absolute inset-1 flex items-center justify-center animate-orbit-purple"
          style={{ transform: 'rotate(55deg)' }}
        >
          <div className="absolute -bottom-1 w-2.5 h-2.5 rounded-full bg-[#D946EF] shadow-[0_0_12px_#D946EF,0_0_24px_#9D4EDD]" />
        </div>

        {/* Particle 3: Glowing Cyber Yellow / Gold (Clockwise with offset phase) */}
        <div 
          className="absolute inset-2 flex items-center justify-center animate-orbit-yellow"
          style={{ transform: 'rotate(130deg)' }}
        >
          <div className="absolute -left-1 w-2.5 h-2.5 rounded-full bg-[#FFD166] shadow-[0_0_12px_#FFE600,0_0_22px_#FFD166]" />
        </div>

        {/* Subtle Ambient Orbit Ring Track */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 150 150">
          <defs>
            <linearGradient id="shutter-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#D946EF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFD166" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <circle
            cx="75"
            cy="75"
            r="66"
            fill="none"
            stroke="url(#shutter-orbit-grad)"
            strokeWidth="1.2"
            strokeDasharray="6 14"
            className="animate-spin-slow"
          />
        </svg>
      </div>

      {/* Main Interactive Shutter Trigger Button */}
      <button
        onClick={onClick}
        disabled={disabled}
        className="group relative flex items-center justify-center focus:outline-none z-20 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        style={{ width: '92px', height: '92px' }}
      >
        {/* Outer Glow Halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/60 via-purple-500/50 to-cyan-400/60 blur-xl opacity-80 group-hover:opacity-100 transition-opacity duration-300 animate-pulse-medium" />

        {/* Outer Cyan/Purple Ring Bezel */}
        <div className="relative w-full h-full rounded-full p-[3.5px] bg-gradient-to-tr from-[#00E5FF] via-[#8A2BE2] to-[#D946EF] shadow-[0_0_30px_rgba(0,229,255,0.7)] flex items-center justify-center">
          {/* Inner Dark Rim */}
          <div className="w-full h-full rounded-full bg-[#05081C] flex items-center justify-center p-[3.5px]">
            
            {/* Shutter Core — Pure Luminous White Circle */}
            <div 
              className={`
                w-full h-full rounded-full flex items-center justify-center transition-all duration-300
                ${isDetecting
                  ? 'bg-slate-700 opacity-60'
                  : 'bg-white shadow-[0_0_20px_#FFFFFF,0_0_40px_rgba(0,229,255,0.9)] group-hover:scale-105'
                }
              `}
            >
              {isDetecting && (
                <LordIcon
                  src={LORD_ICONS.AI_BRAIN}
                  trigger="loop"
                  size={36}
                  colors="primary:#00e5ff,secondary:#d946ef"
                />
              )}
            </div>
          </div>
        </div>
      </button>

      <style>{`
        @keyframes orbit-cyan {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-purple {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes orbit-yellow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-orbit-cyan {
          animation: orbit-cyan 6.5s linear infinite;
        }
        .animate-orbit-purple {
          animation: orbit-purple 8s linear infinite;
        }
        .animate-orbit-yellow {
          animation: orbit-yellow 5.2s linear infinite;
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 18s linear infinite;
        }
      `}</style>
    </div>
  );
};

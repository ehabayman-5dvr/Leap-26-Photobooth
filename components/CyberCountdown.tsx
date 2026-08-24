import React from 'react';

interface CyberCountdownProps {
  count: number;
}

export const CyberCountdown: React.FC<CyberCountdownProps> = ({ count }) => {
  return (
    <div className="relative flex items-center justify-center animate-scale-in" style={{ width: 300, height: 300 }}>
      {/* Outer Rotating Energy Ring */}
      <svg
        className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
        viewBox="0 0 200 200"
      >
        <defs>
          <linearGradient id="countdown-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#8A2BE2" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>
          <filter id="countdown-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Circular Track */}
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="rgba(0, 229, 255, 0.15)"
          strokeWidth="6"
        />

        {/* Dynamic Glowing Gradient Border */}
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="url(#countdown-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#countdown-glow)"
        />

        {/* Orbiting Tech Nodes */}
        <circle cx="100" cy="14" r="3" fill="#FFFFFF" filter="url(#countdown-glow)" />
        <circle cx="100" cy="186" r="3" fill="#FFFFFF" filter="url(#countdown-glow)" />
        <circle cx="14" cy="100" r="3" fill="#00E5FF" />
        <circle cx="186" cy="100" r="3" fill="#D946EF" />
      </svg>

      {/* Translucent Dark Cyber Backplate */}
      <div 
        className="w-[160px] h-[160px] rounded-full bg-[#070A1E]/85 backdrop-blur-md border border-cyan-400/40 flex items-center justify-center relative shadow-[0_0_50px_rgba(0,229,255,0.4)]"
      >
        {/* Pulsing Number */}
        <div
          className="select-none pointer-events-none font-cyber font-black text-white"
          style={{
            fontSize: '6rem',
            lineHeight: 1,
            textShadow: '0 0 20px rgba(0, 229, 255, 0.9), 0 0 40px rgba(217, 70, 239, 0.7)'
          }}
        >
          <span key={count} className="animate-ping-once inline-block">
            {count}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }

        @keyframes ping-once {
          0% { transform: scale(1.4); opacity: 0; }
          20% { transform: scale(1); opacity: 1; }
          80% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.15); opacity: 0; }
        }
        .animate-ping-once {
          animation: ping-once 1s ease-out forwards;
        }

        @keyframes scale-in {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

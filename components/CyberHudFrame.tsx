import React, { useState, useEffect, useRef } from 'react';
import { CyberHudThreeLayer } from './CyberHudThreeLayer';

interface CyberHudFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const CyberHudFrame: React.FC<CyberHudFrameProps> = ({ children, className = '' }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    let animId: number;

    const animateAutoTilt = () => {
      const time = Date.now() * 0.001;
      // Gentle, subtle, automatic floating sway (1.6 deg max)
      const autoX = Math.sin(time * 0.6) * 1.6;
      const autoY = Math.cos(time * 0.45) * 1.2;

      setTilt({ x: autoX, y: autoY });
      animId = requestAnimationFrame(animateAutoTilt);
    };

    animId = requestAnimationFrame(animateAutoTilt);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div 
      ref={frameRef}
      className={`relative flex items-center justify-center ${className}`}
      style={{
        transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease-out'
      }}
    >
      {/* Dynamic Cyber Frame Container */}
      <div className="relative w-full h-full flex items-center justify-center p-[6px] md:p-[10px]">
        
        {/* Interactive Three.js WebGL Photon Layer strictly aligned with the frame */}
        <CyberHudThreeLayer />

        {/* SVG Cyber HUD Borders and Glowing Corner Brackets */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 400 600"
        >
          <defs>
            {/* Linear gradient: Electric Cyan to Neon Purple */}
            <linearGradient id="cyber-frame-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="25%" stopColor="#00A3FF" />
              <stop offset="75%" stopColor="#8A2BE2" />
              <stop offset="100%" stopColor="#D946EF" />
            </linearGradient>

            {/* Cyan Neon Glow Filter */}
            <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Purple Neon Glow Filter */}
            <filter id="purple-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Dual Glow */}
            <filter id="dual-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur1" />
              <feGaussianBlur stdDeviation="6" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Main Bezel Outline */}
          <path
            d="
              M 70 20 
              L 330 20 
              L 380 70 
              L 380 530 
              L 330 580 
              L 70 580 
              L 20 530 
              L 20 70 
              Z
            "
            fill="none"
            stroke="url(#cyber-frame-grad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
            filter="url(#dual-glow)"
          />

          {/* Secondary Outer Thin Accent Wireframe */}
          <path
            d="
              M 85 12 
              L 315 12 
              M 388 85 
              L 388 515 
              M 315 588 
              L 85 588 
              M 12 515 
              L 12 85
            "
            fill="none"
            stroke="url(#cyber-frame-grad)"
            strokeWidth="1.2"
            opacity="0.6"
            strokeDasharray="4 6"
          />

          {/* Corner Notch Accents - Top Left */}
          <path
            d="M 14 90 L 14 65 L 65 14 L 90 14"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="2.5"
            filter="url(#cyan-glow)"
          />
          {/* Corner Notch Accents - Top Right */}
          <path
            d="M 310 14 L 335 14 L 386 65 L 386 90"
            fill="none"
            stroke="#D946EF"
            strokeWidth="2.5"
            filter="url(#purple-glow)"
          />
          {/* Corner Notch Accents - Bottom Right */}
          <path
            d="M 386 510 L 386 535 L 335 586 L 310 586"
            fill="none"
            stroke="#D946EF"
            strokeWidth="2.5"
            filter="url(#purple-glow)"
          />
          {/* Corner Notch Accents - Bottom Left */}
          <path
            d="M 90 586 L 65 586 L 14 535 L 14 510"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="2.5"
            filter="url(#cyan-glow)"
          />

          {/* Top Center Tech Tab with Luminous Node */}
          <g>
            <path
              d="M 150 16 L 165 24 L 235 24 L 250 16 Z"
              fill="#060A1D"
              stroke="url(#cyber-frame-grad)"
              strokeWidth="1.5"
            />
            <line x1="170" y1="20" x2="230" y2="20" stroke="#00E5FF" strokeWidth="2" filter="url(#cyan-glow)" />
            <circle cx="200" cy="20" r="3.5" fill="#FFFFFF" filter="url(#cyan-glow)" />
          </g>

          {/* Bottom Center Tech Tab with Luminous Node */}
          <g>
            <path
              d="M 150 584 L 165 576 L 235 576 L 250 584 Z"
              fill="#060A1D"
              stroke="url(#cyber-frame-grad)"
              strokeWidth="1.5"
            />
            <line x1="170" y1="580" x2="230" y2="580" stroke="#8A2BE2" strokeWidth="2" filter="url(#purple-glow)" />
            <circle cx="200" cy="580" r="3.5" fill="#FFFFFF" filter="url(#purple-glow)" />
          </g>

          {/* Side Tech Indicators - Left Cyan */}
          <line x1="18" y1="260" x2="18" y2="340" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" filter="url(#cyan-glow)" />
          <circle cx="18" cy="245" r="2" fill="#00E5FF" />
          <circle cx="18" cy="355" r="2" fill="#00E5FF" />

          {/* Side Tech Indicators - Right Purple */}
          <line x1="382" y1="260" x2="382" y2="340" stroke="#D946EF" strokeWidth="4" strokeLinecap="round" filter="url(#purple-glow)" />
          <circle cx="382" cy="245" r="2" fill="#D946EF" />
          <circle cx="382" cy="355" r="2" fill="#D946EF" />
        </svg>

        {/* Viewport Interior - Chamfer Clipped Content Frame */}
        <div 
          className="relative w-full h-full overflow-hidden bg-[#030614] z-10"
          style={{
            clipPath: 'polygon(17.5% 3.33%, 82.5% 3.33%, 95% 11.67%, 95% 88.33%, 82.5% 96.67%, 17.5% 96.67%, 5% 88.33%, 5% 11.67%)',
            boxShadow: 'inset 0 0 35px rgba(0, 229, 255, 0.15), inset 0 0 60px rgba(138, 43, 226, 0.1)'
          }}
        >
          {children}

          {/* Subtle Cyber Corner Grid Marks inside viewport */}
          <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-[#00E5FF]/60 pointer-events-none z-30" />
          <div className="absolute top-6 right-6 w-4 h-4 border-t-2 border-r-2 border-[#D946EF]/60 pointer-events-none z-30" />
          <div className="absolute bottom-6 left-6 w-4 h-4 border-b-2 border-l-2 border-[#00E5FF]/60 pointer-events-none z-30" />
          <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-[#D946EF]/60 pointer-events-none z-30" />

          {/* Ambient Corner Scanner Lines */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent pointer-events-none z-30" />
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#D946EF]/40 to-transparent pointer-events-none z-30" />
        </div>
      </div>
    </div>
  );
};

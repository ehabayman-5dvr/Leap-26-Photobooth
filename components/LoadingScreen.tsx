import React, { useState, useEffect } from 'react';
import { CyberBackground } from './CyberBackground';
import { LordIcon, LORD_ICONS } from './LordIcon';

const LOADING_MESSAGES = [
  'INITIALIZING NEURAL PROFILE...',
  'ANALYZING FACIAL TOPOGRAPHY...',
  'SYNTHESIZING FUTURE CAREER ENVIRONMENT...',
  'INTEGRATING HOLOGRAPHIC INTERFACES...',
  'HARMONIZING AMBIENT LIGHTING...',
  'FINALIZING HIGH-FIDELITY PORTRAIT...'
];

export const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-[#040612] overflow-hidden select-none">
      {/* Dynamic Cyber Background */}
      <CyberBackground />

      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center max-w-lg w-full">
        
        {/* Holographic Quantum Reactor / Neural Ring Loader */}
        <div className="relative flex items-center justify-center mb-12" style={{ width: 280, height: 280 }}>
          
          {/* Ambient Glow Aura */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/20 via-purple-500/20 to-cyan-400/20 blur-3xl animate-pulse" />

          {/* Outer Segmented Rotating Ring */}
          <svg className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="load-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="50%" stopColor="#8A2BE2" />
                <stop offset="100%" stopColor="#D946EF" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#load-grad-1)"
              strokeWidth="3"
              strokeDasharray="14 18"
              strokeLinecap="round"
            />
            <circle cx="100" cy="10" r="4" fill="#00E5FF" />
            <circle cx="100" cy="190" r="4" fill="#D946EF" />
          </svg>

          {/* Middle Counter-Rotating Track */}
          <svg className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] animate-spin-reverse pointer-events-none" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="rgba(0, 229, 255, 0.4)"
              strokeWidth="2"
              strokeDasharray="40 20 10 20"
            />
          </svg>

          {/* Inner Energy Core with LordIcon Quantum Brain */}
          <div className="w-[140px] h-[140px] rounded-full bg-[#070D28]/90 border-2 border-cyan-400/60 shadow-[0_0_40px_rgba(0,229,255,0.5)] flex flex-col items-center justify-center relative backdrop-blur-md">
            <LordIcon
              src={LORD_ICONS.AI_BRAIN}
              trigger="loop"
              size={56}
              colors="primary:#00e5ff,secondary:#d946ef"
              className="drop-shadow-[0_0_12px_rgba(0,229,255,0.9)]"
            />
            <div className="flex gap-1.5 mt-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>

        {/* Dynamic Status Text */}
        <div className="h-16 flex flex-col items-center justify-center">
          <h2 
            key={messageIndex}
            className="text-xl md:text-2xl font-cyber font-bold text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(0,229,255,0.8)] animate-fade-in"
          >
            {LOADING_MESSAGES[messageIndex]}
          </h2>
          <p className="text-cyan-300/70 text-xs font-mono tracking-widest mt-2">
            SYNTHESIZING GENERATIVE MATRIX...
          </p>
        </div>

        {/* Privacy / Security Notice */}
        <div className="mt-14 px-6 py-3 rounded-2xl bg-[#080D26]/70 border border-cyan-500/25 backdrop-blur-md">
          <p className="text-xs md:text-sm font-tech text-cyan-200/80 tracking-wider">
            Your captured image is processed in real time and securely cleared after each session.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 7s linear infinite;
        }
      `}</style>
    </div>
  );
};

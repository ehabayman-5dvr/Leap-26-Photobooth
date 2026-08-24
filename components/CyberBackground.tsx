import React from 'react';
import { CyberMatrixParticles } from './CyberMatrixParticles';

export const CyberBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto bg-[#040612]">
      {/* Interactive 3D Matrix Space Particles (Three.js) */}
      <CyberMatrixParticles />

      {/* Cyber Circuit Lines & Matrix Data Columns (SVG) with high transparency */}
      <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="stream-cyan" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stream-purple" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D946EF" stopOpacity="0" />
            <stop offset="50%" stopColor="#8A2BE2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D946EF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Vertical Data Bus Lines */}
        <line x1="80" y1="0" x2="80" y2="1920" stroke="#00E5FF" strokeWidth="1" strokeDasharray="6 14" opacity="0.3" />
        <line x1="140" y1="0" x2="140" y2="1920" stroke="#00A3FF" strokeWidth="1.5" strokeDasharray="12 20" opacity="0.4" />
        <line x1="940" y1="0" x2="940" y2="1920" stroke="#8A2BE2" strokeWidth="1.5" strokeDasharray="12 20" opacity="0.4" />
        <line x1="1000" y1="0" x2="1000" y2="1920" stroke="#D946EF" strokeWidth="1" strokeDasharray="6 14" opacity="0.3" />

        {/* Data Stream Pulses */}
        <line x1="140" y1="200" x2="140" y2="600" stroke="url(#stream-cyan)" strokeWidth="3" className="animate-pulse" />
        <line x1="940" y1="300" x2="940" y2="700" stroke="url(#stream-purple)" strokeWidth="3" className="animate-pulse" style={{ animationDelay: '1s' }} />
      </svg>
    </div>
  );
};

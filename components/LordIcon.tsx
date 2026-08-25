import React from 'react';

// Declarations for the custom lord-icon web component in JSX for React 18 & 19
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'lord-icon': any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'lord-icon': any;
    }
  }
}

export interface LordIconProps {
  src: string;
  trigger?: 'hover' | 'click' | 'loop' | 'loop-on-hover' | 'morph' | 'boomerang' | 'in';
  colors?: string;
  size?: number;
  className?: string;
  delay?: number | string;
}

export const LordIcon: React.FC<LordIconProps> = ({
  src,
  trigger = 'hover',
  colors = 'primary:#00e5ff,secondary:#d946ef',
  size = 32,
  className = '',
  delay
}) => {
  return (
    <div className={`inline-flex items-center justify-center flex-shrink-0 ${className}`} style={{ width: size, height: size }}>
      <lord-icon
        src={src}
        trigger={trigger}
        delay={delay}
        colors={colors}
        style={{ width: `${size}px`, height: `${size}px` }}
      />
    </div>
  );
};

// Curated Collection of Futuristic Lordicon URLs
export const LORD_ICONS = {
  // Navigation & Actions
  RELOAD: 'https://cdn.lordicon.com/rsbokaso.json',      // Animated Refresh/Reload
  ROCKET: 'https://cdn.lordicon.com/vduvxizq.json',      // Futuristic Rocket Launch
  ADVENTURE: 'https://cdn.lordicon.com/kthelypq.json',   // Explore/Adventure Compass & Journey
  ARROW_RIGHT: 'https://cdn.lordicon.com/vduvxizq.json', // Proceed / Forward
  PORTAL: 'https://cdn.lordicon.com/etwtznjn.json',      // Galaxy / Planet Orbit

  // Technology & AI
  AI_BRAIN: 'https://cdn.lordicon.com/gqzfzudq.json',    // Digital AI Chip / Brain
  QUANTUM: 'https://cdn.lordicon.com/abfverha.json',     // Quantum / High-Tech Orb
  SPARKLE: 'https://cdn.lordicon.com/wzwygmng.json',     // Shimmering Stars / Magic
  SCANNER: 'https://cdn.lordicon.com/gsqxdxog.json',     // Barcode / QR Scanner
  QR_CARD: 'https://cdn.lordicon.com/udwhdpod.json',     // Cloud / Digital Download

  // Camera & Media
  CAMERA: 'https://cdn.lordicon.com/vixtkkbk.json',      // Shutter Lens / Focus
  CHECK: 'https://cdn.lordicon.com/lomfljuq.json',       // Verified Check
};

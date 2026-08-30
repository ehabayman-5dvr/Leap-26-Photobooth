import React, { useState, useEffect } from 'react';
import { CareerData, EraData, FaceDetectionResult } from '../types';
import { CyberHudFrame } from './CyberHudFrame';
import { CyberBackground } from './CyberBackground';
import { LordIcon, LORD_ICONS } from './LordIcon';
import { uploadImageToCloudinary } from '../services/cloudinaryService';
import { compositeImageWithFrame } from '../services/frameCompositeService';

interface ResultScreenProps {
  imageSrc: string;
  rawImage: string;
  prompt: string;
  era: CareerData | EraData;
  faceData: FaceDetectionResult | null;
  onRestart: () => void;
  onUpdateImage: (newImage: string) => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  imageSrc,
  era,
  prompt,
  onRestart
}) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Auto-Upload Image directly to Cloudinary (MCIT-Leap26 folder) with static frame overlay
  useEffect(() => {
    let isCancelled = false;

    const uploadImage = async () => {
      if (!imageSrc) return;
      setIsUploading(true);
      setQrCodeUrl(null);

      try {
        // Bake the Cyber HUD frame overlay onto the image
        const framedImage = await compositeImageWithFrame(imageSrc);

        const result = await uploadImageToCloudinary(framedImage, {
          career: era.name,
          prompt: prompt
        });

        if (!isCancelled && result.qrCodeUrl) {
          setQrCodeUrl(result.qrCodeUrl);
        }
      } catch (error) {
        console.error('[Cloudinary Upload] Error:', error);
      } finally {
        if (!isCancelled) {
          setIsUploading(false);
        }
      }
    };

    uploadImage();

    return () => {
      isCancelled = true;
    };
  }, [imageSrc, era.name, prompt]);

  return (
    <div className="h-full w-full relative overflow-hidden bg-[#040612] flex flex-col items-center justify-between p-2 sm:p-4 select-none">
      {/* Dynamic Cyber Background */}
      <CyberBackground />

      {/* Main Content Card: Cyber HUD Frame with Result */}
      <div className="relative z-10 w-full flex-grow flex items-center justify-center max-h-[82vh] my-auto animate-scale-in">
        <div className="h-full aspect-[2/3] max-w-full relative flex items-center justify-center">
          <CyberHudFrame className="w-full h-full">
            <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
              <img
                src={imageSrc}
                alt="Generated Future Career Portrait"
                draggable="false"
                className="w-full h-full object-cover"
              />

              {/* Bottom Logos Frame Bar Overlay taking the cut frame shape */}
              <div 
                className="absolute inset-x-0 bottom-0 pointer-events-none z-20 flex items-center justify-center"
                style={{
                  height: '14.5%',
                  background: 'linear-gradient(90deg, #42b8ff 0%, #5f8dff 40%, #7c63ff 80%, #8b4dff 100%)',
                  paddingBottom: '3.2%'
                }}
              >
                <div className="w-[76%] h-full flex items-center justify-center">
                  <img
                    src="/Logos-Frame.png"
                    alt="LEAP & Future Skills Logos"
                    className="w-full h-full object-contain"
                    draggable="false"
                  />
                </div>
              </div>
            </div>
          </CyberHudFrame>
        </div>
      </div>

      {/* Bottom Controls Area: Glowing QR & Compact Interactive Animated Button */}
      <div className="relative z-20 w-full max-w-3xl px-3 sm:px-4 flex flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 pb-3 md:pb-5 animate-slide-in-bottom">
        
        {/* INTERACTIVE ANIMATED NEW JOURNEY BUTTON WITH LORDICON */}
        <div className="flex justify-center flex-shrink-0">
          <button
            onClick={onRestart}
            className="cyber-button-glow group relative px-4 py-3 sm:px-6 sm:py-4 md:px-7 md:py-4 rounded-[20px] md:rounded-[24px] overflow-hidden flex items-center justify-center gap-2.5 sm:gap-3 transition-all duration-300 active:scale-95 cursor-pointer"
          >
            {/* Outer Animated Shimmering Gradient Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF] via-[#9D4EDD] to-[#D946EF] animate-gradient-fast rounded-[20px] md:rounded-[24px] p-[2px] md:p-[2.5px]">
              {/* Inner Dark Glass Surface */}
              <div className="w-full h-full bg-[#080D26]/90 group-hover:bg-[#0E163E]/90 backdrop-blur-xl rounded-[18px] md:rounded-[22px] transition-colors duration-300" />
            </div>

            {/* Glowing Light Sweep Highlight */}
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12 -translate-x-full group-hover:animate-shine pointer-events-none" />

            {/* Ambient Pulsing Aura Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/40 via-purple-600/40 to-pink-500/40 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Button Content with Animated LordIcon */}
            <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
              <LordIcon
                src={LORD_ICONS.PORTAL}
                trigger="loop"
                size={26}
                colors="primary:#00e5ff,secondary:#d946ef"
                className="drop-shadow-[0_0_10px_rgba(0,229,255,0.9)]"
              />
              <span 
                className="text-xs sm:text-sm md:text-base font-cyber font-black tracking-[0.12em] sm:tracking-[0.16em] md:tracking-[0.2em] text-white uppercase whitespace-nowrap"
                style={{
                  textShadow: '0 0 12px rgba(0, 229, 255, 0.8), 0 0 25px rgba(217, 70, 239, 0.6)'
                }}
              >
                New Journey
              </span>
              <LordIcon
                src={LORD_ICONS.SPARKLE}
                trigger="loop"
                size={22}
                colors="primary:#d946ef,secondary:#ffffff"
                className="drop-shadow-[0_0_8px_rgba(217,70,239,0.9)]"
              />
            </div>
          </button>
        </div>

        {/* GLOWING HOLOGRAPHIC QR CARD WITH LORDICON */}
        <div className="flex flex-col items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* Holographic Glowing Outer Container */}
          <div className="relative p-[2px] sm:p-[3px] rounded-[20px] sm:rounded-[28px] bg-gradient-to-tr from-[#00E5FF] via-[#7B2CBF] to-[#D946EF] shadow-[0_0_30px_rgba(0,229,255,0.4),0_0_50px_rgba(217,70,239,0.3)] animate-pulse-medium">
            
            {/* Ambient Background Blur Glow */}
            <div className="absolute -inset-1.5 sm:-inset-2 bg-gradient-to-r from-cyan-400/30 to-purple-600/30 blur-lg sm:blur-xl rounded-[24px] sm:rounded-[32px] pointer-events-none" />

            {/* Inner QR Card */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 bg-white rounded-[18px] sm:rounded-[26px] p-2 sm:p-3 flex flex-col items-center justify-center overflow-hidden">
              {isUploading ? (
                <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">
                  <LordIcon
                    src={LORD_ICONS.SCANNER}
                    trigger="loop"
                    size={36}
                    colors="primary:#7b2cbf,secondary:#00e5ff"
                  />
                  <span className="text-[9px] sm:text-[11px] text-slate-700 font-cyber font-bold uppercase tracking-wider animate-pulse">
                    Generating QR
                  </span>
                </div>
              ) : qrCodeUrl ? (
                <img
                  src={qrCodeUrl}
                  alt="QR Code for Photo Download"
                  draggable="false"
                  className="w-full h-full object-contain drop-shadow-sm rounded-[10px] sm:rounded-[14px]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 sm:gap-2">
                  <LordIcon
                    src={LORD_ICONS.QR_CARD}
                    trigger="loop"
                    size={36}
                    colors="primary:#7b2cbf,secondary:#00e5ff"
                  />
                  <span className="text-[9px] sm:text-[10px] text-slate-500 font-cyber font-bold uppercase">Preparing</span>
                </div>
              )}

              {/* Corner Tech Brackets on QR Card */}
              <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t-2 border-l-2 border-cyan-500 pointer-events-none" />
              <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t-2 border-r-2 border-purple-500 pointer-events-none" />
              <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b-2 border-l-2 border-cyan-500 pointer-events-none" />
              <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b-2 border-r-2 border-purple-500 pointer-events-none" />
            </div>
          </div>

          {/* Subtitle with pulsing radar dot */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 animate-ping" />
            <span 
              className="text-[10px] sm:text-xs md:text-sm font-cyber font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-cyan-200 whitespace-nowrap"
              style={{ textShadow: '0 0 10px rgba(0, 229, 255, 0.8)' }}
            >
              Scan for Digital Copy
            </span>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes gradient-fast {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-fast {
          background-size: 200% 200%;
          animation: gradient-fast 3.5s ease infinite;
        }

        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(250%) skewX(-15deg); }
        }
        .animate-shine {
          animation: shine 1.2s ease-in-out infinite;
        }

        .cyber-button-glow:hover {
          box-shadow: 0 0 45px rgba(0, 229, 255, 0.8), 0 0 80px rgba(217, 70, 239, 0.5);
          transform: translateY(-2px) scale(1.02);
        }

        @keyframes scale-in {
          from { transform: scale(0.92); opacity: 0; }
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
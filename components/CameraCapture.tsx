import React, { useRef, useEffect, useState, useCallback } from 'react';
import { RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { CyberCountdown } from './CyberCountdown';
import { CyberHudFrame } from './CyberHudFrame';
import { CyberShutterButton } from './CyberShutterButton';
import { CyberBackground } from './CyberBackground';
import { LordIcon, LORD_ICONS } from './LordIcon';
import { loadFaceApiModels, detectFaces } from '../services/faceService';
import { CareerData, EraData, FaceDetectionResult } from '../types';

interface CameraCaptureProps {
  era: CareerData | EraData | null;
  onCapture: (image: string, faceData: FaceDetectionResult) => void;
  onBack?: () => void;
  isProcessing?: boolean;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({
  era,
  onCapture,
  isProcessing = false
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showFlash, setShowFlash] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const loaded = await loadFaceApiModels();
        setModelsLoaded(loaded);

        // Booth setup: Camera is physically rotated 90 degrees.
        // We request landscape resolution and rotate it in code.
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        setError("Camera access denied or unavailable.");
        console.error(err);
      }
    };
    init();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCaptureImmediate = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || isDetecting) return;
    setIsDetecting(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;

    // Final Booth Output: 1080x1920 Portrait
    const canvasWidth = 1080;
    const canvasHeight = 1920;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.save();

      // Booth setup: Camera is landscape and rotated 90 deg (Clockwise)
      ctx.translate(canvasWidth / 2, canvasHeight / 2);
      ctx.rotate(Math.PI / 2);
      ctx.scale(-1, 1);

      // Calculate scale to cover 1080x1920
      const scale = Math.max(canvasHeight / video.videoWidth, canvasWidth / video.videoHeight);
      const drawWidth = video.videoWidth * scale;
      const drawHeight = video.videoHeight * scale;

      ctx.drawImage(video, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      ctx.restore();

      const imageData = canvas.toDataURL('image/jpeg', 0.9);
      const faceData = await detectFaces(canvas, modelsLoaded);
      onCapture(imageData, faceData);
    }
    setIsDetecting(false);
  }, [era, modelsLoaded, onCapture, isDetecting]);

  const captureRef = useRef(handleCaptureImmediate);
  useEffect(() => {
    captureRef.current = handleCaptureImmediate;
  }, [handleCaptureImmediate]);

  // Handle countdown logic (5 seconds as in the reference design)
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setShowFlash(true);

      const captureTimer = setTimeout(() => {
        captureRef.current?.();

        setTimeout(() => {
          setShowFlash(false);
          setCountdown(null);
        }, 500);
      }, 50);
      return () => clearTimeout(captureTimer);
    }
  }, [countdown]);

  const startCaptureSequence = () => {
    if (countdown !== null || isDetecting) return;
    setCountdown(3);
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-[#040612] relative overflow-hidden">
        <CyberBackground />
        <div className="relative z-10 p-8 rounded-3xl bg-[#080D26]/90 border border-cyan-500/30 backdrop-blur-xl flex flex-col items-center max-w-md shadow-[0_0_50px_rgba(0,229,255,0.2)]">
          <AlertCircle className="w-16 h-16 text-cyan-400 mb-4 animate-pulse" />
          <h2 className="text-xl font-cyber font-bold text-white mb-2 uppercase tracking-wider">Camera Feed Offline</h2>
          <p className="text-cyan-200/70 text-sm font-tech">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#040612] relative flex flex-col items-center justify-between overflow-hidden p-2 sm:p-4 select-none">
      {/* Dynamic Interactive Cyber Background */}
      <CyberBackground />

      {/* Main Central Viewport: Cyber HUD Frame with Video */}
      <div className="relative z-10 w-full flex-grow flex items-center justify-center max-h-[82vh] my-auto">
        <div className="h-full aspect-[2/3] max-w-full relative flex items-center justify-center">
          <CyberHudFrame className="w-full h-full">
            {/* Live Rotated Video Preview */}
            <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute transform rotate-[90deg] scale-x-[-1] object-cover"
                style={{
                  width: '100vh',
                  height: '100vw',
                  maxWidth: 'none'
                }}
              />
              <canvas ref={canvasRef} className="hidden" />

              {/* Countdown Overlay Inside Video Viewport */}
              {countdown !== null && countdown > 0 && (
                <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-[2px] pointer-events-none">
                  <CyberCountdown count={countdown} />
                </div>
              )}

              {/* Flash Effect on shutter release */}
              {showFlash && (
                <div className="absolute inset-0 z-50 bg-white animate-flash-out pointer-events-none" />
              )}
            </div>
          </CyberHudFrame>
        </div>
      </div>

      {/* Model Loading Overlay */}
      {!modelsLoaded && !error && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#040612]/85 backdrop-blur-md animate-fade-in">
          <div className="relative mb-4">
            <LordIcon
              src={LORD_ICONS.AI_BRAIN}
              trigger="loop"
              size={64}
              colors="primary:#00e5ff,secondary:#d946ef"
              className="drop-shadow-[0_0_20px_rgba(0,229,255,0.8)]"
            />
          </div>
          <p className="text-white text-lg font-cyber font-bold tracking-[0.25em] drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]">
            INITIALIZING NEURAL MODELS
          </p>
          <p className="text-cyan-300/60 text-xs mt-2 font-mono tracking-widest">
            Loading real-time face detection...
          </p>
        </div>
      )}

      {/* Bottom Shutter Pad Area */}
      {!isProcessing && (
        <div className="relative z-20 pb-4 md:pb-8 flex flex-col items-center justify-center w-full">
          <CyberShutterButton
            onClick={startCaptureSequence}
            disabled={isDetecting || countdown !== null}
            isDetecting={isDetecting}
          />
        </div>
      )}
    </div>
  );
};
import React, { useState, useCallback, useEffect } from 'react';
import { AppScreen, CareerData, EraData, FaceDetectionResult } from './types';
import { CAREERS } from './constants';
import { CameraCapture } from './components/CameraCapture';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultScreen } from './components/ResultScreen';
import { CapturePreview } from './components/CapturePreview';
import { generateHistoricalImage } from './services/geminiService';
import { emitHostEvent } from './services/hostBridge';

const App: React.FC = () => {
  // Direct Camera Start
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.CAMERA);
  
  // Sequential Career Tracking (0 to CAREERS.length - 1, repeating on each restart)
  const [careerIndex, setCareerIndex] = useState<number>(0);
  const selectedEra: CareerData | EraData = CAREERS[careerIndex] || CAREERS[0];

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [rawGeneratedImage, setRawGeneratedImage] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [faceDetectionResult, setFaceDetectionResult] = useState<FaceDetectionResult | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  // Emit screen change to host bridge whenever screen changes
  useEffect(() => {
    emitHostEvent('SCREEN_CHANGE', { screen: currentScreen, career: selectedEra.name });
  }, [currentScreen, selectedEra.name]);

  const handleCapture = (imageSrc: string, faceData: FaceDetectionResult) => {
    setCapturedImage(imageSrc);
    setFaceDetectionResult(faceData);
    emitHostEvent('PHOTO_CAPTURED', { faceCount: faceData.totalPeople, career: selectedEra.name });
    setCurrentScreen(AppScreen.PREVIEW);
  };

  const startAIProcessing = useCallback(async () => {
    if (!selectedEra || !capturedImage || !faceDetectionResult) return;

    setCurrentScreen(AppScreen.PROCESSING);
    emitHostEvent('AI_PROCESSING_START', { era: selectedEra.name });

    try {
      // Execute the AI image generation flow
      const result = await generateHistoricalImage(
        capturedImage,
        selectedEra,
        faceDetectionResult
      );

      if (result && result.image) {
        setGeneratedPrompt(result.prompt);
        setRawGeneratedImage(result.image);
        setGeneratedImage(result.image);

        emitHostEvent('AI_PROCESSING_SUCCESS', { era: selectedEra.name });
        setCurrentScreen(AppScreen.RESULT);
      } else {
        throw new Error("No image data received from the API.");
      }
    } catch (e) {
      console.error("AI Processing Error:", e);
      emitHostEvent('AI_PROCESSING_ERROR', { error: String(e) });
      setCurrentScreen(AppScreen.PREVIEW);
      alert('An error occurred while generating your future career portrait. Please try again.');
    }
  }, [selectedEra, capturedImage, faceDetectionResult]);

  const handleRestart = () => {
    // Advance to next sequential career in circular order (0 -> 1 -> 2 -> ... -> 8 -> 0)
    setCareerIndex(prevIndex => (prevIndex + 1) % CAREERS.length);

    setCapturedImage(null);
    setGeneratedImage(null);
    setRawGeneratedImage(null);
    setGeneratedPrompt('');
    setFaceDetectionResult(null);

    setSessionKey(prev => prev + 1);
    emitHostEvent('BOOTH_RESTART');
    setCurrentScreen(AppScreen.CAMERA);
  };

  const handleUpdateImage = (newImage: string) => {
    setGeneratedImage(newImage);
  };

  const handleGlobalClick = () => {
    try {
      if (document.fullscreenEnabled && !document.fullscreenElement && window.self === window.top) {
        document.documentElement.requestFullscreen().catch(() => { });
      }
    } catch (e) {
      // Safe fallback
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.CAMERA:
        return (
          <CameraCapture 
            era={selectedEra} 
            onCapture={handleCapture} 
          />
        );

      case AppScreen.PREVIEW:
        return capturedImage ? (
          <CapturePreview
            imageSrc={capturedImage}
            era={selectedEra}
            onRetake={() => setCurrentScreen(AppScreen.CAMERA)}
            onProceed={startAIProcessing}
          />
        ) : (
          <CameraCapture 
            era={selectedEra} 
            onCapture={handleCapture} 
          />
        );

      case AppScreen.PROCESSING:
        return <LoadingScreen />;

      case AppScreen.RESULT:
        return selectedEra && generatedImage ? (
          <ResultScreen
            imageSrc={generatedImage}
            rawImage={rawGeneratedImage || ''}
            prompt={generatedPrompt}
            era={selectedEra}
            faceData={faceDetectionResult}
            onRestart={handleRestart}
            onUpdateImage={handleUpdateImage}
          />
        ) : (
          <LoadingScreen />
        );

      default:
        return (
          <CameraCapture 
            era={selectedEra} 
            onCapture={handleCapture} 
          />
        );
    }
  };

  return (
    <div
      className="h-[100dvh] w-screen bg-[#040612] text-[#E0F2FE] flex flex-col overflow-hidden select-none"
      onClick={handleGlobalClick}
    >
      {/* Dynamic Main UI */}
      <main className="flex-grow relative z-20 h-full w-full" key={sessionKey}>
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;
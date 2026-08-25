# Leap 26 - Tech Conference Photobooth

A standalone, web-based AI Photobooth application celebrating future tech careers at Leap 26. Built with React 19, TypeScript, Three.js / WebGL, TensorFlow.js Face-API, and Google Gemini Generative AI.

Designed to run seamlessly as a standalone web application in any modern browser, or embedded inside **Unity (Vuplex 3D WebView / CEF)** and **Unreal Engine (WebBrowser Widget / CEF)**.

---

## Features

- **100% Self-Contained**: Handles camera capture (upright 90° portrait orientation), face detection, AI image transformation, frame compositing, cloud QR sharing, and borderless 4x6 photo printing directly in-app.
- **No PWA / No Service Worker**: Clean, instant, cache-free deployment.
- **Embedded Host Bridge (Optional `postMessage`)**: Emits lifecycle events (`PHOTO_CAPTURED`, `PHOTO_PRINT`, `BOOTH_RESTART`, `SCREEN_CHANGE`) so parent engines (Unity / Unreal) can sync external booth lights, audio, or 3D scene elements.
- **Direct Web Printing**: Dedicated 4x6 / 1200x1800 borderless print engine with instant user feedback.

---

## Quick Start

### 1. Prerequisites
- **Node.js**: v18 or higher

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Create or edit `.env.local` in the project root:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run Locally (Dev Server)
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 5. Build for Production (Static Web Output)
```bash
npm run build
```
The compiled, production-ready static assets will be output to the `dist/` directory.

### 6. Preview Production Build
```bash
npm run preview
```

---

## Embedding in Unity & Unreal

### Unity (Vuplex 3D WebView / CEF)
Load the URL or local build path into your WebView component:
```csharp
// Example Unity C# listener
webViewPrefab.WebView.MessageEmitted += (sender, eventArgs) => {
    Debug.Log("Photobooth event: " + eventArgs.Value);
};
```

### Unreal Engine (WebBrowser Widget)
Point your `UWebBrowser` component to the photobooth URL. Events can be received via bound UObjects or console delegates.

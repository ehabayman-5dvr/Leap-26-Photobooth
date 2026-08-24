/**
 * Host Bridge Utility
 * Emits optional lifecycle and interaction events to parent environments
 * (Unity Vuplex WebView, Unreal WebBrowser, or standard web iframes).
 * 
 * Note: The Photobooth is 100% self-contained and functions completely
 * even if no host is listening.
 */

export interface HostEvent {
  type: string;
  payload?: any;
  timestamp?: number;
}

export const emitHostEvent = (type: string, payload?: any) => {
  const event: HostEvent = {
    type,
    payload,
    timestamp: Date.now(),
  };

  // 1. Standard Web / Iframe parent
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(event, '*');
    }
  } catch (e) {
    // Ignore cross-origin issues
  }

  // 2. Unity Vuplex 3D WebView
  try {
    const vuplex = (window as any).vuplex;
    if (vuplex && typeof vuplex.postMessage === 'function') {
      vuplex.postMessage(event);
    }
  } catch (e) {
    // Ignore
  }

  // 3. Unreal Engine WebBrowser Widget bound object
  try {
    const ue = (window as any).ue;
    if (ue && ue.photobooth && typeof ue.photobooth.onEvent === 'function') {
      ue.photobooth.onEvent(JSON.stringify(event));
    }
  } catch (e) {
    // Ignore
  }
};

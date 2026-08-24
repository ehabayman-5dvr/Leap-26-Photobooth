import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CyberHudThreeLayer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    let animationFrameId: number;

    // 1. Scene & Orthographic Camera for pixel-perfect HUD alignment
    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 600;

    const camera = new THREE.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      1,
      1000
    );
    camera.position.z = 100;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Particle Glow Texture
    const createGlowTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.25, 'rgba(0, 229, 255, 0.95)');
      gradient.addColorStop(0.6, 'rgba(217, 70, 239, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createGlowTexture();

    // 4. Exact Chamfer Path matching the SVG Bezel:
    // SVG viewBox="0 0 400 600"
    // Path: M 70 20 L 330 20 L 380 70 L 380 530 L 330 580 L 70 580 L 20 530 L 20 70 Z
    const getCurveForDimensions = (w: number, h: number) => {
      const scaleX = w / 400;
      const scaleY = h / 600;

      const svgToThree = (sx: number, sy: number) => {
        return new THREE.Vector3(
          sx * scaleX - w / 2,
          -(sy * scaleY - h / 2),
          0
        );
      };

      const pts = [
        svgToThree(70, 20),
        svgToThree(330, 20),
        svgToThree(380, 70),
        svgToThree(380, 530),
        svgToThree(330, 580),
        svgToThree(70, 580),
        svgToThree(20, 530),
        svgToThree(20, 70),
        svgToThree(70, 20)
      ];

      return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.1);
    };

    let currentCurve = getCurveForDimensions(width, height);

    // 5. Traveling Laser Photons strictly locked to the perimeter path
    const photonCount = 36;
    const photonPositions = new Float32Array(photonCount * 3);
    const photonColors = new Float32Array(photonCount * 3);
    const photonProgress = new Float32Array(photonCount);
    const photonSpeeds = new Float32Array(photonCount);

    const cyanColor = new THREE.Color('#00E5FF');
    const magentaColor = new THREE.Color('#D946EF');
    const whiteColor = new THREE.Color('#FFFFFF');

    for (let i = 0; i < photonCount; i++) {
      photonProgress[i] = i / photonCount;
      photonSpeeds[i] = 0.0012 + (i % 2) * 0.0006;

      const pt = currentCurve.getPoint(photonProgress[i]);
      const i3 = i * 3;
      photonPositions[i3] = pt.x;
      photonPositions[i3 + 1] = pt.y;
      photonPositions[i3 + 2] = 2;

      let col = cyanColor;
      if (i % 3 === 0) col = whiteColor;
      else if (i % 2 === 0) col = magentaColor;

      photonColors[i3] = col.r;
      photonColors[i3 + 1] = col.g;
      photonColors[i3 + 2] = col.b;
    }

    const photonGeometry = new THREE.BufferGeometry();
    photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
    photonGeometry.setAttribute('color', new THREE.BufferAttribute(photonColors, 3));

    const photonMaterial = new THREE.PointsMaterial({
      size: 14,
      map: particleTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const photonParticles = new THREE.Points(photonGeometry, photonMaterial);
    scene.add(photonParticles);

    // 6. Resize Observer to keep pixel-perfect alignment on resize
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      if (newW === 0 || newH === 0) return;

      camera.left = -newW / 2;
      camera.right = newW / 2;
      camera.top = newH / 2;
      camera.bottom = -newH / 2;
      camera.updateProjectionMatrix();

      renderer.setSize(newW, newH);
      currentCurve = getCurveForDimensions(newW, newH);
    });

    resizeObserver.observe(container);

    // 7. Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const posAttr = photonGeometry.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < photonCount; i++) {
        photonProgress[i] = (photonProgress[i] + photonSpeeds[i]) % 1;
        const pt = currentCurve.getPoint(photonProgress[i]);
        const i3 = i * 3;
        posArr[i3] = pt.x;
        posArr[i3 + 1] = pt.y;
        posArr[i3 + 2] = 2;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      photonGeometry.dispose();
      photonMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-30 overflow-hidden"
    />
  );
};

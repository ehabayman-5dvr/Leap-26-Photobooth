import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CyberMatrixParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let animationFrameId: number;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      1,
      2000
    );
    camera.position.z = 800;

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Create Circular Glow Particle Texture
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.25, 'rgba(0, 229, 255, 0.9)');
      gradient.addColorStop(0.55, 'rgba(138, 43, 226, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    const particleTexture = createParticleTexture();

    // 4. Matrix & Space Particle Cloud
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const cyanColor = new THREE.Color('#00E5FF');
    const blueColor = new THREE.Color('#0066FF');
    const purpleColor = new THREE.Color('#9D4EDD');
    const magentaColor = new THREE.Color('#D946EF');
    const whiteColor = new THREE.Color('#FFFFFF');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Space volume distribution
      const x = (Math.random() - 0.5) * 1400;
      const y = (Math.random() - 0.5) * 1800;
      const z = (Math.random() - 0.5) * 1000;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      originalPositions[i3] = x;
      originalPositions[i3 + 1] = y;
      originalPositions[i3 + 2] = z;

      // Gentle matrix vertical drift velocities (slowed down for smooth ambient feel)
      velocities[i3] = (Math.random() - 0.5) * 0.12;
      velocities[i3 + 1] = -(0.15 + Math.random() * 0.35); // Slow, elegant matrix downward stream
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.12;

      // Varied colors
      const randColor = Math.random();
      let chosenColor = cyanColor;
      if (randColor < 0.35) chosenColor = cyanColor;
      else if (randColor < 0.65) chosenColor = purpleColor;
      else if (randColor < 0.85) chosenColor = blueColor;
      else if (randColor < 0.95) chosenColor = magentaColor;
      else chosenColor = whiteColor;

      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;

      scales[i] = 12 + Math.random() * 20;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 16,
      map: particleTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 5. Connective Cyber Matrix Grid Constellation (Connecting lines for nearby particles)
    const lineCount = 300;
    const linePositions = new Float32Array(lineCount * 6);
    const lineColors = new Float32Array(lineCount * 6);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // 6. Interactive Mouse & Touch Tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let mouseWorldX = 0;
    let mouseWorldY = 0;

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      targetMouseX = (clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(clientY / window.innerHeight - 0.5) * 2;

      // Project mouse into approximate 3D world space
      mouseWorldX = targetMouseX * 600;
      mouseWorldY = targetMouseY * 800;
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    // 7. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth Camera Parallax Lerp
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      camera.position.x = currentMouseX * 120;
      camera.position.y = currentMouseY * 120;
      camera.lookAt(scene.position);

      // Rotate particle cloud gently and smoothly
      particles.rotation.y = elapsedTime * 0.015;
      particles.rotation.x = Math.sin(elapsedTime * 0.012) * 0.02;

      const positionAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = positionAttr.array as Float32Array;

      // Particle physics and matrix flow with interactive mouse repulsion
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Downward vertical matrix flow
        posArray[i3 + 1] += velocities[i3 + 1];

        // Loop particles when they fall past the bottom
        if (posArray[i3 + 1] < -900) {
          posArray[i3 + 1] = 900;
          posArray[i3] = (Math.random() - 0.5) * 1400;
        }

        // Interactive mouse magnetic repulsion
        const dx = posArray[i3] - mouseWorldX;
        const dy = posArray[i3 + 1] - mouseWorldY;
        const distSq = dx * dx + dy * dy;
        const maxDist = 220;

        if (distSq < maxDist * maxDist && distSq > 0) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / maxDist) * 8;
          posArray[i3] += (dx / dist) * force;
          posArray[i3 + 1] += (dy / dist) * force;
        } else {
          // Slowly restore horizontal drift
          posArray[i3] += (originalPositions[i3] - posArray[i3]) * 0.005;
        }
      }

      positionAttr.needsUpdate = true;

      // Dynamic Matrix Connector Lines update (connect a subset of close particles)
      let lineIndex = 0;
      const linePosArray = lineGeometry.attributes.position.array as Float32Array;
      const lineColArray = lineGeometry.attributes.color.array as Float32Array;

      const step = 8;
      for (let i = 0; i < particleCount && lineIndex < lineCount; i += step) {
        for (let j = i + step; j < particleCount && lineIndex < lineCount; j += step) {
          const i3 = i * 3;
          const j3 = j * 3;

          const dx = posArray[i3] - posArray[j3];
          const dy = posArray[i3 + 1] - posArray[j3 + 1];
          const dz = posArray[i3 + 2] - posArray[j3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < 130 * 130) {
            const l6 = lineIndex * 6;
            linePosArray[l6] = posArray[i3];
            linePosArray[l6 + 1] = posArray[i3 + 1];
            linePosArray[l6 + 2] = posArray[i3 + 2];

            linePosArray[l6 + 3] = posArray[j3];
            linePosArray[l6 + 4] = posArray[j3 + 1];
            linePosArray[l6 + 5] = posArray[j3 + 2];

            // Neon line gradient
            lineColArray[l6] = 0.0;
            lineColArray[l6 + 1] = 0.9;
            lineColArray[l6 + 2] = 1.0;

            lineColArray[l6 + 3] = 0.85;
            lineColArray[l6 + 4] = 0.27;
            lineColArray[l6 + 5] = 0.94;

            lineIndex++;
          }
        }
      }

      // Hide remaining inactive line segments
      for (let k = lineIndex * 6; k < lineCount * 6; k++) {
        linePosArray[k] = 0;
      }

      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-auto overflow-hidden z-0"
      style={{
        background: 'radial-gradient(ellipse at center, #070B24 0%, #040612 70%, #02030A 100%)'
      }}
    />
  );
};

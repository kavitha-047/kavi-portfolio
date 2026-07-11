"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Sample palette greens
const GREEN_PALETTE = [
  "#39FF6A",
  "#7CFF9E",
  "#0FBF44",
  "#B9FFC9",
  "#1E8F3B",
];

// Helper to interpolate between two values
const lerp = (start: number, end: number, amt: number) => {
  return (1 - amt) * start + amt * end;
};

// Smoothstep helper for progress curves
const smoothstep = (x: number) => {
  return x * x * (3 - 2 * x);
};

// Helper to convert hex to RGB object
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0.22, g: 1.0, b: 0.4 };
};

export default function ParticleAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const smoothScrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check accessibility media query
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 2.6, 5.2);
    camera.lookAt(0, 0.2, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create soft radial-gradient particle texture dynamically
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    // Particle setups
    const discCount = 2600;
    const beamCount = 900;
    const totalCount = discCount + beamCount;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(totalCount * 3);
    const colors = new Float32Array(totalCount * 3);

    // Metadata arrays for computation loop
    const particleData: Array<{
      type: "disc" | "beam";
      // Portal properties
      baseAngle: number;
      radius: number;
      speed: number;
      baseY: number;
      // Dispersed target coordinates
      dispX: number;
      dispY: number;
      dispZ: number;
    }> = [];

    // 1. Generate Disc Particles (Vortex spiral)
    for (let i = 0; i < discCount; i++) {
      const armIndex = i % 3;
      const t = i / discCount; // 0 to 1
      const armOffset = (armIndex * 2 * Math.PI) / 3;
      const jitterRadius = (Math.random() - 0.5) * 0.08;
      const radius = t * 2.1 + jitterRadius;
      
      const jitterAngle = (Math.random() - 0.5) * 0.1;
      const baseAngle = t * 2 * Math.PI * 3.2 + armOffset + jitterAngle;
      
      // Speed is faster near the center
      const speed = 0.5 * (1.8 / (radius + 0.3));

      // Dispersed coordinates (blown outward and upward)
      const dirX = Math.cos(baseAngle);
      const dirZ = Math.sin(baseAngle);
      const dist = 6.5 + (Math.random() - 0.5) * 1.5;
      const dispX = dirX * dist + (Math.random() - 0.5) * 0.5;
      const dispZ = dirZ * dist + (Math.random() - 0.5) * 0.5;
      const dispY = 2.0 + Math.random() * 3.0;

      particleData.push({
        type: "disc",
        baseAngle,
        radius,
        speed,
        baseY: 0,
        dispX,
        dispY,
        dispZ,
      });

      // Sample colors from green palette
      const colHex = GREEN_PALETTE[Math.floor(Math.random() * GREEN_PALETTE.length)];
      const rgb = hexToRgb(colHex);
      colors[i * 3] = rgb.r;
      colors[i * 3 + 1] = rgb.g;
      colors[i * 3 + 2] = rgb.b;
    }

    // 2. Generate rising beam particles
    for (let i = 0; i < beamCount; i++) {
      const idx = discCount + i;
      const radius = Math.random() * 2.1;
      const angle = Math.random() * 2 * Math.PI;
      const baseY = Math.random() * 4.6;
      const speed = 0.4 + Math.random() * 0.6; // vertical drift speed

      // Dispersed coordinates
      const dispX = Math.cos(angle) * (6.5 + Math.random() * 2);
      const dispZ = Math.sin(angle) * (6.5 + Math.random() * 2);
      const dispY = baseY + 2 + Math.random() * 3;

      particleData.push({
        type: "beam",
        baseAngle: angle,
        radius,
        speed,
        baseY,
        dispX,
        dispY,
        dispZ,
      });

      // Beams use lighter colors for energy streams
      const colHex = GREEN_PALETTE[Math.floor(Math.random() * GREEN_PALETTE.length)];
      const rgb = hexToRgb(colHex);
      colors[idx * 3] = rgb.r;
      colors[idx * 3 + 1] = rgb.g;
      colors[idx * 3 + 2] = rgb.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle Material
    const material = new THREE.PointsMaterial({
      size: 0.08,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      vertexColors: true,
      opacity: 0.95,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Scroll listener inside particle animation component
    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      scrollProgressRef.current = progress;
    };
    window.addEventListener("scroll", handleScroll);

    // Mouse movement drift
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -0.5 to 0.5
      mouseRef.current.x = e.clientX / window.innerWidth - 0.5;
      mouseRef.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const positionAttr = geometry.getAttribute("position") as THREE.BufferAttribute;

      // 1. Smooth scroll progress using Lerp
      let smoothProgress = 0;
      if (prefersReducedMotion) {
        smoothScrollProgressRef.current = 0;
      } else {
        smoothScrollProgressRef.current = lerp(
          smoothScrollProgressRef.current,
          scrollProgressRef.current,
          0.08 // Lerp factor
        );
        smoothProgress = smoothScrollProgressRef.current;
      }

      const tProgress = smoothstep(smoothProgress);

      // Fade material opacity based on scroll
      // Disc: 0.95 -> 0.05. Beams: 0.5 -> 0.03
      // We can approximate an overall linear fade for the material opacity
      material.opacity = lerp(0.95, 0.04, tProgress);

      // 2. Animate and morph particles
      for (let i = 0; i < totalCount; i++) {
        const data = particleData[i];
        
        let portalX = 0;
        let portalY = 0;
        let portalZ = 0;

        if (data.type === "disc") {
          // Rotate vortex
          const angle = data.baseAngle + (prefersReducedMotion ? 0 : data.speed * elapsedTime * 0.8);
          portalX = Math.cos(angle) * data.radius;
          portalY = 0;
          portalZ = Math.sin(angle) * data.radius;
        } else {
          // Beam vertical rise
          const driftY = prefersReducedMotion ? 0 : data.speed * elapsedTime * 0.7;
          portalY = (data.baseY + driftY) % 4.6;
          portalX = Math.cos(data.baseAngle) * data.radius;
          portalZ = Math.sin(data.baseAngle) * data.radius;
        }

        // Morph to dispersed target
        const currentX = lerp(portalX, data.dispX, tProgress);
        const currentY = lerp(portalY, data.dispY, tProgress);
        const currentZ = lerp(portalZ, data.dispZ, tProgress);

        positionAttr.setXYZ(i, currentX, currentY, currentZ);
      }

      positionAttr.needsUpdate = true;

      // 3. Smooth camera drift based on mouse
      if (!prefersReducedMotion) {
        smoothMouseRef.current.x = lerp(smoothMouseRef.current.x, mouseRef.current.x, 0.05);
        smoothMouseRef.current.y = lerp(smoothMouseRef.current.y, mouseRef.current.y, 0.05);

        // Calculate targeted camera drift
        const targetCamX = smoothMouseRef.current.x * 1.5;
        const targetCamY = 2.6 - smoothMouseRef.current.y * 0.8;
        camera.position.x = targetCamX;
        camera.position.y = targetCamY;
        camera.lookAt(0, 0.2, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup resources
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();

      // Dispose Three.js objects to avoid memory leaks
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full bg-black select-none pointer-events-none z-0"
    />
  );
}

"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailPosition, setTrailPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // Check if device is mobile
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    setIsHidden(false);
    document.body.classList.add("custom-cursor-active");

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    // Add listeners for hover states on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.classList.contains("interactive-cursor")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  // Smooth trail effect using requestAnimationFrame
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    let animFrame: number;
    
    const updateTrail = () => {
      setTrailPosition((prev) => {
        // Linear interpolation to make the outer ring lag smoothly
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animFrame = requestAnimationFrame(updateTrail);
    };

    animFrame = requestAnimationFrame(updateTrail);

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [position]);

  if (isHidden) return null;

  return (
    <>
      {/* Outer Ring (trailing) */}
      <div
        className="custom-cursor fixed pointer-events-none rounded-full z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 will-change-transform transition-all duration-150 ease-out"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          width: isHovering ? "52px" : "32px",
          height: isHovering ? "52px" : "32px",
          border: "1.5px solid #00FF66",
          boxShadow: isHovering 
            ? "0 0 15px rgba(0, 255, 102, 0.4)" 
            : "0 0 8px rgba(0, 255, 102, 0.2)",
        }}
      />
      {/* Inner Dot */}
      <div
        className="custom-cursor fixed pointer-events-none rounded-full z-[10000] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "6px",
          height: "6px",
          backgroundColor: "#00FF66",
          boxShadow: "0 0 8px #00FF66",
        }}
      />
    </>
  );
}

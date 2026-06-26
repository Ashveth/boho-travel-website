"use client";
import React, { useState, useEffect } from "react";
import { useTribe } from "@/context/TribeContext";

export default function CustomCursor() {
  const { tribe } = useTribe();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsHidden(false);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeaveWindow = () => {
      setIsHidden(true);
    };

    const handleMouseEnterWindow = () => {
      setIsHidden(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);

    // Apply interactive hover triggers
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "SELECT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.classList.contains("interactive-hover")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Animate the ring with a slight delay
  useEffect(() => {
    let animationFrameId: number;

    const followMouse = () => {
      setRingPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        
        // Linear interpolation for smoothing: ring lags behind dot
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(followMouse);
    };

    animationFrameId = requestAnimationFrame(followMouse);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  // Handle continuous rotation for the outer HUD ring
  useEffect(() => {
    let animationFrameId: number;
    const rotate = () => {
      setRotation((prev) => (prev + (isHovered ? 1.2 : 0.35)) % 360);
      animationFrameId = requestAnimationFrame(rotate);
    };
    animationFrameId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  if (isHidden) return null;

  const color = tribe === "chhora" ? "#d4af37" : "#4ade80";

  return (
    <>
      {/* Precision inner reticle dot (styled as a diamond that scales and glows on hover) */}
      <div
        className="custom-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) rotate(45deg) scale(${isHovered ? 1.4 : 1})`,
          backgroundColor: color,
          boxShadow: isHovered ? `0 0 12px ${color}` : "none",
          width: "6px",
          height: "6px",
          borderRadius: "1.5px", // Diamond shape
          transition: "transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275), background-color 0.3s, box-shadow 0.3s",
        }}
      />

      {/* Advanced HUD compass outer ring */}
      <div
        className="custom-cursor-ring"
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          width: isHovered ? "54px" : "40px",
          height: isHovered ? "54px" : "40px",
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          transition: "width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          {/* Main outer ring */}
          <circle
            cx="30"
            cy="30"
            r="26"
            stroke={color}
            strokeWidth={isHovered ? 1.5 : 1}
            strokeOpacity={isHovered ? 0.95 : 0.45}
            strokeDasharray={isHovered ? "4 4" : "12 6"}
            style={{ transition: "stroke-dasharray 0.3s, stroke-width 0.3s, stroke-opacity 0.3s, stroke 0.3s" }}
          />

          {/* Inner dotted target ring */}
          {isHovered && (
            <circle
              cx="30"
              cy="30"
              r="17"
              stroke={color}
              strokeWidth="0.75"
              strokeOpacity="0.5"
              strokeDasharray="2 3"
            />
          )}

          {/* Crosshair cardinal ticks */}
          <line x1="30" y1="0" x2="30" y2="4" stroke={color} strokeWidth="1.5" strokeOpacity={isHovered ? 1 : 0.6} style={{ transition: "stroke 0.3s" }} />
          <line x1="30" y1="56" x2="30" y2="60" stroke={color} strokeWidth="1.5" strokeOpacity={isHovered ? 1 : 0.6} style={{ transition: "stroke 0.3s" }} />
          <line x1="0" y1="30" x2="4" y2="30" stroke={color} strokeWidth="1.5" strokeOpacity={isHovered ? 1 : 0.6} style={{ transition: "stroke 0.3s" }} />
          <line x1="56" y1="30" x2="60" y2="30" stroke={color} strokeWidth="1.5" strokeOpacity={isHovered ? 1 : 0.6} style={{ transition: "stroke 0.3s" }} />

          {/* Extra diagonal ticks on hover */}
          {isHovered && (
            <>
              <line x1="12" y1="12" x2="15" y2="15" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
              <line x1="48" y1="12" x2="45" y2="15" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
              <line x1="12" y1="48" x2="15" y2="45" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
              <line x1="48" y1="48" x2="45" y2="45" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
            </>
          )}
        </svg>
      </div>
    </>
  );
}

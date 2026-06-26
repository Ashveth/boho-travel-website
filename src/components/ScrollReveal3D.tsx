"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollReveal3DProps {
  children: React.ReactNode;
  className?: string;
}

export default function ScrollReveal3D({ children, className = "" }: ScrollReveal3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track the scroll percentage of this container relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 3D perspective rotation (degrees along X axis)
  // Starts tilted backward by 24 degrees, flattens out in the middle, and tilts forward as it exits the screen
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [24, 0, 0, -24]);
  
  // Z-axis movement (pushing element back into the background when not in focus)
  const translateZ = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [-80, 0, 0, -80]);
  
  // Opacity transitions to fade items in and out at viewport borders
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.35, 1, 1, 0.35]);
  
  // Y-axis parallax translation (subtle vertical shift for fluid scrolling velocity)
  const y = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [35, 0, 0, -35]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        perspective: "1000px", // Required context for nested 3D child renders
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        style={{
          rotateX,
          z: translateZ,
          opacity,
          y,
          transformStyle: "preserve-3d",
          height: "100%",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

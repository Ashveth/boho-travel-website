"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1600; // 1.6s total loading
    const intervalTime = 16; // ~60fps
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step + Math.random() * 3;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsDone(true), 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100vh" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:p-12 select-none bg-[#fbd12b]"
          style={{
            backgroundImage: "url('/loading_bg.png')",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Header row with HUD Glass capsules */}
          <div className="flex justify-between items-center w-full">
            <div className="bg-black/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-lg">
              <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] font-black text-white uppercase">BOHO / CLAN INDEX</span>
            </div>
            <div className="bg-black/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-lg">
              <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] font-black text-white uppercase">EST. 2026</span>
            </div>
          </div>

          {/* Spacer */}
          <div className="flex-grow" />

          {/* Footer row with HUD status and rotating progress circle */}
          <div className="flex justify-between items-end w-full">
            {/* Status Info Capsule */}
            <div className="bg-black/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl max-w-xs shadow-lg flex flex-col gap-1">
              <span className="font-mono text-[8px] tracking-[0.2em] font-black text-[#fbd12b] uppercase">INITIATING MOVEMENT</span>
              <span className="text-[10px] tracking-wider font-semibold text-white/70">LOADING SYSTEM DATA...</span>
            </div>
            
            {/* Progress Circular Badge */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-black/95 backdrop-blur-md border border-[#fbd12b]/30 flex flex-col items-center justify-center font-mono select-none shadow-2xl relative">
              <span className="text-2xl md:text-3xl font-black text-white tracking-tight">{Math.floor(progress)}</span>
              <span className="text-[8px] font-black text-[#fbd12b] uppercase tracking-widest mt-0.5">% LOADED</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "INITIALIZING SYSTEM_CORE v2.6.0...",
  "CHECKING HARDWARE INTEGRITY... OK",
  "LOADING KERNEL MODULES...",
  "MOUNTING MEMORY_BANKS... DONE",
  "ESTABLISHING SECURE_CONNECTION...",
  "DECRYPTING IDENTITY_DATA...",
  "BOOT_SEQUENCE_COMPLETE.",
  "USER_ACCESS_GRANTED."
];

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    if (currentLine < bootLines.length) {
      const timeout = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 120); 
      return () => clearTimeout(timeout);
    } else {
      const finalTimeout = setTimeout(() => {
        setIsVisible(false);
      }, 800);
      return () => clearTimeout(finalTimeout);
    }
  }, [currentLine]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } 
          }}
          className="fixed inset-0 z-[200] bg-background flex items-center justify-center p-6"
        >
          {/* Effet scanlines hérité de ton CSS global */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] terminal-scanlines" />
          
          <div className="max-w-md w-full font-mono text-[10px] md:text-xs tracking-tighter">
            <div className="space-y-1.5">
              {bootLines.slice(0, currentLine).map((line, index) => (
                <div key={index} className="flex gap-4">
                  <span className="opacity-20">[{((index + 1) * 12).toString().padStart(2, '0')}%]</span>
                  <span className={index === bootLines.length - 1 ? "text-accent font-bold" : "opacity-80"}>
                    {line}
                  </span>
                </div>
              ))}
              
              {currentLine < bootLines.length && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-accent ml-2 align-middle"
                />
              )}
            </div>
            
            {/* Petite barre de progression discrète en bas du texte */}
            <div className="mt-8 h-[1px] w-full bg-foreground/5 relative overflow-hidden">
              <motion.div 
                className="absolute h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${(currentLine / bootLines.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
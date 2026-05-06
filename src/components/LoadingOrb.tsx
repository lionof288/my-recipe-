import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function LoadingOrb() {
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "Analyzing ingredients...",
    "Exploring global cuisines...",
    "Designing perfect recipe...",
    "Crafting gourmet steps..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-brand-bg/90 backdrop-blur-2xl flex flex-col items-center justify-center">
      <div className="relative w-64 h-64">
        {/* Outer Glow */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-brand-accent/20 blur-[60px] rounded-full"
        />
        
        {/* Core Orb */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute inset-4 rounded-full border-2 border-brand-accent/30 flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/40 via-transparent to-brand-secondary/40 animate-pulse" />
          <div className="w-full h-full backdrop-blur-sm rounded-full border border-white/10" />
        </motion.div>

        {/* Small Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              x: [0, (i % 2 === 0 ? 100 : -100), 0],
              y: [0, (i < 3 ? 100 : -100), 0],
              scale: [0, 1, 0],
              opacity: [0, 0.8, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-brand-accent rounded-full blur-[2px]"
          />
        ))}
      </div>

      <motion.div 
        key={textIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="mt-12 text-2xl font-display font-medium tracking-wide text-white/80"
      >
        {texts[textIndex]}
      </motion.div>
    </div>
  );
}

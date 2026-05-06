import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, CheckCircle2, Play, Timer } from "lucide-react";

interface Props {
  steps: string[];
  recipeName: string;
  onClose: () => void;
}

export default function CookingMode({ steps, recipeName, onClose }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const progress = ((currentStep + 1) / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-brand-bg/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 w-full p-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20">
            <Timer className="w-5 h-5 text-brand-accent" />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">Cooking Mode</h3>
            <p className="text-xl font-display font-bold">{recipeName}</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-brand-accent"
        />
      </div>

      {/* Content Area */}
      <div className="max-w-3xl w-full flex flex-col items-center gap-12">
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-accent mb-4 block">
            Step {currentStep + 1} of {steps.length}
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-2xl md:text-4xl lg:text-5xl font-display font-medium leading-[1.3] text-white/90"
            >
              {steps[currentStep]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <button 
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all ${
              currentStep === 0 
                ? "border-white/5 text-white/10" 
                : "border-white/10 bg-white/5 hover:bg-white/10 text-white"
            }`}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <button 
            onClick={currentStep === steps.length - 1 ? onClose : nextStep}
            className="h-16 px-12 rounded-2xl bg-brand-accent text-black font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-transform active:scale-95 group shadow-lg shadow-brand-accent/20"
          >
            {currentStep === steps.length - 1 ? (
              <>
                <CheckCircle2 className="w-5 h-5" /> Done
              </>
            ) : (
              <>
                Next Step <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Future Steps Preview */}
      {currentStep < steps.length - 1 && (
        <div className="absolute bottom-12 left-0 w-full px-12 flex justify-center">
          <div className="max-w-xl w-full opacity-40 hover:opacity-60 transition-opacity flex items-center gap-4">
             <div className="text-[10px] uppercase font-bold tracking-widest flex-shrink-0">Next Up</div>
             <div className="h-px bg-white/20 flex-1" />
             <div className="text-xs italic line-clamp-1">{steps[currentStep + 1]}</div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

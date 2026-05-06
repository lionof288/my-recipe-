import { motion, AnimatePresence } from "motion/react";
import React, { useState, useRef } from "react";
import { Camera, Upload, X, Loader2, Sparkles } from "lucide-react";
import { detectIngredients } from "../services/gemini";

interface Props {
  onDetected: (ingredients: string[]) => void;
  onClose: () => void;
}

export default function FridgeScanner({ onDetected, onClose }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    
    setIsScanning(true);
    try {
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      const detected = await detectIngredients(base64Data, mimeType);
      onDetected(detected);
    } catch (error) {
      console.error("Scan failed:", error);
      alert("Failed to scan image. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass w-full max-w-2xl overflow-hidden relative border-white/20"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
        >
          <X className="w-5 h-5 text-white/60" />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-brand-accent/20 rounded-xl flex items-center justify-center">
              <Camera className="w-6 h-6 text-brand-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold">Fridge Scanner</h3>
              <p className="text-sm text-white/40">Upload a photo of your ingredients to detect them automatically.</p>
            </div>
          </div>

          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-white/10 hover:border-brand-accent/40 rounded-2xl aspect-video flex flex-col items-center justify-center gap-4 cursor-pointer transition-all group hover:bg-white/5"
            >
              <div className="p-4 bg-white/5 rounded-full group-hover:bg-brand-accent/10 transition-colors">
                <Upload className="w-8 h-8 text-white/20 group-hover:text-brand-accent transition-colors" />
              </div>
              <p className="text-sm font-medium text-white/40 group-hover:text-white/60 transition-colors">
                Click or drag to upload photo
              </p>
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10">
                <img src={image} alt="Fridge Preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-lg text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                {isScanning && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                    <Loader2 className="w-10 h-10 text-brand-accent animate-spin" />
                    <p className="text-brand-accent font-bold uppercase tracking-widest text-xs animate-pulse">Scanning Ingredients...</p>
                    <motion.div 
                      className="absolute left-0 right-0 h-1 bg-brand-accent shadow-[0_0_15px_var(--color-brand-accent)]"
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setImage(null)}
                  className="btn-secondary flex-1"
                >
                  Change Photo
                </button>
                <button 
                  onClick={handleScan}
                  disabled={isScanning}
                  className="btn-primary flex-1 glow-accent flex items-center justify-center gap-2"
                >
                  {isScanning ? "Scanning..." : (
                    <>
                      <Sparkles className="w-4 h-4" /> Start Scan
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

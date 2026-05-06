import { motion, AnimatePresence } from "motion/react";
import { X, Shield, FileText, Scale } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "privacy" | "terms";
}

export default function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  const content = {
    privacy: {
      title: "Privacy Policy",
      icon: <Shield className="w-5 h-5 text-brand-accent" />,
      text: `
        ## 1. Information Collection
        At Culina AI, we collect information you provide directly to us when you create an account, generate recipes, or communicate with us. This includes your name, email address, and culinary preferences.

        ## 2. AI Cooking Insights
        We use advanced machine learning to analyze your taste preferences and ingredients. This data is used to provide personalized recipe recommendations and to improve our flavor-mapping algorithms.

        ## 3. Data Protection
        Your culinary data is yours. We implement industry-standard security measures to protect your information. We do not sell your personal data to third parties.

        ## 4. Cookies and Tracking
        We use cookies to enhance your browsing experience and analyze site traffic. You can control cookie settings through your browser.

        ## 5. Global Privacy Rights
        Depending on your location, you may have rights under data protection laws (like GDPR or CCPA) to access, correct, or delete your personal data.
      `
    },
    terms: {
      title: "Terms of Service",
      icon: <Scale className="w-5 h-5 text-brand-accent" />,
      text: `
        ## 1. Acceptance of Terms
        By accessing Culina AI, you agree to follow these terms and all applicable laws. If you do not agree, you must not use our services.

        ## 2. Service Description
        Culina AI provides AI-generated culinary inspiration. While our recipes are meticulously calculated, we are not responsible for individual cooking results or dietary reactions.

        ## 3. User Conduct
        Users are responsible for the ingredients they use and ensuring they are safe for consumption. Do not attempt to bypass our AI safety filters or scrape our proprietary datasets.

        ## 4. Intellectual Property
        The unique flavor-mapping systems and branding are property of Culina AI. Recipes generated for you are for personal use.

        ## 5. Limitation of Liability
        In no event shall Culina AI be liable for any indirect, incidental, or consequential damages resulting from your use of the platform.
      `
    }
  };

  const activeContent = content[type];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-bg/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-bg border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                {activeContent.icon}
                <h2 className="text-xl font-bold tracking-tight">{activeContent.title}</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                id={`close-${type}-modal`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="prose prose-invert prose-brand prose-sm max-w-none">
                {activeContent.text.split("\n\n").map((paragraph, i) => {
                  if (paragraph.trim().startsWith("##")) {
                    return (
                      <h3 key={i} className="text-brand-accent mt-6 mb-3 font-bold uppercase tracking-widest text-[10px]">
                        {paragraph.replace("##", "").trim()}
                      </h3>
                    );
                  }
                  return (
                    <p key={i} className="text-white/60 leading-relaxed mb-4">
                      {paragraph.trim()}
                    </p>
                  );
                })}
              </div>
            </div>

            <div className="p-6 border-t border-white/5 bg-white/[0.02] flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                Understood
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

import { motion } from "motion/react";
import { Mail, Phone, MessageSquare, Send, Globe, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col lg:flex-row gap-24">
        {/* Info Column */}
        <div className="lg:w-1/3">
           <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
           >
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic tracking-tight">
                Connect <br /> with <span className="accent-text">AI.</span>
              </h1>
              <p className="text-white/40 text-lg mb-12">
                Have a feature request or need technical support with your neural cooking? Reach out to our human operators.
              </p>

              <div className="space-y-8">
                 <a href="mailto:arslanramzan.co@gmail.com" className="group flex items-center gap-6 p-6 rounded-3xl glass hover:bg-brand-accent/10 transition-all border-white/5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-black transition-all">
                       <Mail className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Email US</p>
                       <p className="text-sm font-bold text-white/80">arslanramzan.co@gmail.com</p>
                    </div>
                 </a>
                 <a href="https://wa.me/923191436401" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 p-6 rounded-3xl glass hover:bg-brand-accent/10 transition-all border-white/5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-black transition-all">
                       <Phone className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">WhatsApp</p>
                       <p className="text-sm font-bold text-white/80">+92 319 1436401</p>
                    </div>
                 </a>
                 <div className="flex items-center gap-6 p-6 rounded-3xl glass border-white/5 opacity-50 grayscale cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                       <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">HQ Location</p>
                       <p className="text-sm font-bold text-white/80">Virtual / Silicon Nexus</p>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Form Column */}
        <div className="flex-1">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
             className="glass p-12 rounded-[3.5rem] border-white/10"
           >
              <h2 className="text-2xl font-display font-bold mb-12 tracking-tight italic">Send a <span className="accent-text">Transmission.</span></h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <label className="text-[11px] font-black uppercase tracking-widest text-white/30">Your Identity</label>
                       <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-all" />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[11px] font-black uppercase tracking-widest text-white/30">Electronic Mail</label>
                       <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-all" />
                    </div>
                 </div>
                 <div className="space-y-4">
                    <label className="text-[11px] font-black uppercase tracking-widest text-white/30">Subject</label>
                    <select className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-all appearance-none cursor-pointer">
                       <option className="bg-brand-bg">Neural Bug Report</option>
                       <option className="bg-brand-bg">Feature Collaboration</option>
                       <option className="bg-brand-bg">Premium Inquiry</option>
                       <option className="bg-brand-bg">Other Inquiries</option>
                    </select>
                 </div>
                 <div className="space-y-4">
                    <label className="text-[11px] font-black uppercase tracking-widest text-white/30">Your Message</label>
                    <textarea rows={6} placeholder="Describe your request..." className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-accent transition-all resize-none" />
                 </div>
                 <button className="w-full py-6 rounded-2xl bg-brand-accent text-black font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-brand-accent/20">
                    <Send className="w-4 h-4" /> Send Message
                 </button>
              </form>
           </motion.div>
        </div>
      </div>
    </div>
  );
}

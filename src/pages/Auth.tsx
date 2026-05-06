import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LogIn, UserPlus, Mail, Lock, ArrowRight, ShieldCheck, Github, Chrome } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we use Google Login
    await login();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-[4rem] overflow-hidden shadow-2xl">
        {/* Visual Side */}
        <div className="relative hidden lg:block p-16 bg-brand-accent/5">
           <div className="absolute top-0 right-0 w-2/3 h-full bg-brand-accent/10 blur-[120px] -z-10" />
           <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full flex flex-col justify-between"
           >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-accent flex items-center justify-center text-black mb-12">
                   <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-5xl font-display font-bold italic tracking-tight mb-8">
                  Welcome to the <br /> <span className="accent-text">Architecture.</span>
                </h2>
                <p className="text-white/40 text-lg leading-relaxed max-w-sm">
                  Join 70k+ taste makers redefining the boundaries of the home kitchen.
                </p>
              </div>
              
              <div className="p-8 rounded-3xl glass border-white/10">
                 <p className="text-xs text-white/30 italic leading-relaxed">
                   "Culina AI has completely changed how I think about ingredient logic. It feels like cooking with a mentor from the future."
                 </p>
                 <div className="mt-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Elena Ross</span>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Form Side */}
        <div className="bg-brand-bg p-12 md:p-20">
            <div className="max-w-sm mx-auto">
                <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5 mb-12">
                   <button 
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isLogin ? "bg-white/10 text-white" : "text-white/30 hover:text-white"}`}
                   >
                     Login
                   </button>
                   <button 
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isLogin ? "bg-white/10 text-white" : "text-white/30 hover:text-white"}`}
                   >
                     Register
                   </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={isLogin ? 'login' : 'register'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h3 className="text-3xl font-display font-bold mb-10 italic tracking-tight">
                        {isLogin ? 'Access Portal.' : 'Initialize Profile.'}
                    </h3>

                    <form className="space-y-6" onSubmit={handleAuth}>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <input type="email" placeholder="arslan@culina.ai" className="w-full bg-white/5 border border-white/5 rounded-2xl pl-16 pr-6 py-5 text-sm focus:outline-none focus:border-brand-accent transition-all" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Access Secret</label>
                        <div className="relative">
                          <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/5 rounded-2xl pl-16 pr-6 py-5 text-sm focus:outline-none focus:border-brand-accent transition-all" />
                        </div>
                        {isLogin && (
                          <div className="text-right">
                             <button type="button" className="text-[10px] font-black uppercase tracking-widest text-brand-accent hover:underline">Forgot Password?</button>
                          </div>
                        )}
                      </div>

                      <button type="submit" className="w-full py-6 rounded-2xl bg-brand-accent text-black font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-brand-accent/10">
                        {isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                        {isLogin ? "Authenticate" : "Create Profile"}
                      </button>
                    </form>

                    <div className="my-10 flex items-center gap-4">
                       <div className="h-px flex-1 bg-white/5" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-white/20">OR CONTINUIE WITH</span>
                       <div className="h-px flex-1 bg-white/5" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <button onClick={handleAuth} className="py-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                          <Chrome className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Google</span>
                       </button>
                       <button onClick={handleAuth} className="py-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                          <Github className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">GitHub</span>
                       </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
            </div>
        </div>
      </div>
    </div>
  );
}

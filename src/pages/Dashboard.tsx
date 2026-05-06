import { useAuth } from "../contexts/AuthContext";
import { useRecipes } from "../contexts/RecipeContext";
import TasteDNAProfile from "../components/TasteDNAProfile";
import { motion } from "motion/react";
import { User, Settings, Shield, Award, Clock, History, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const { state, setState, savedRecipes } = useRecipes();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 space-y-8">
          <div className="glass p-8 rounded-[2rem] text-center border-white/10 overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-24 bg-brand-accent/10 blur-[40px] -z-10" />
            <div className="w-24 h-24 rounded-[2rem] bg-white/5 border border-white/5 p-1 mx-auto mb-6">
              <img 
                src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.uid}`} 
                className="w-full h-full object-cover rounded-[1.75rem]"
                alt="Avatar"
              />
            </div>
            <h3 className="text-xl font-bold mb-1 truncate">{user?.displayName || "Culinary Architect"}</h3>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-black mb-6">{user?.email}</p>
            
            <div className="flex justify-center gap-2 mb-8">
              <div className="px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5">
                <Shield className="w-3 h-3" /> Certified Expert
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden text-center">
              <div className="bg-brand-bg py-4">
                <p className="text-xl font-bold">{savedRecipes.length}</p>
                <p className="text-[8px] uppercase tracking-widest text-white/30 font-black">History</p>
              </div>
              <div className="bg-brand-bg py-4">
                <p className="text-xl font-bold">{state.favoritesCount}</p>
                <p className="text-[8px] uppercase tracking-widest text-white/30 font-black">Favorites</p>
              </div>
            </div>
          </div>

          <nav className="glass rounded-[2rem] border-white/5 p-4 space-y-2">
             {[
               { icon: <User className="w-4 h-4" />, label: "Profile", active: true },
               { icon: <History className="w-4 h-4" />, label: "Generation History", link: "/library" },
               { icon: <Calendar className="w-4 h-4" />, label: "Meal Plan", link: "/library" },
               { icon: <Settings className="w-4 h-4" />, label: "Settings", link: "/settings" },
             ].map((item, i) => (
               item.link ? (
                 <Link 
                   key={i} 
                   to={item.link}
                   className="w-full flex items-center gap-4 px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5 transition-all"
                 >
                   {item.icon} {item.label}
                 </Link>
               ) : (
                 <button 
                   key={i}
                   className="w-full flex items-center gap-4 px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest bg-brand-accent text-black shadow-lg shadow-brand-accent/10"
                 >
                   {item.icon} {item.label}
                 </button>
               )
             ))}
          </nav>

          <div className="glass p-8 rounded-[2rem] border-brand-accent/20 bg-brand-accent/5">
             <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-brand-accent" />
                <h4 className="text-sm font-bold uppercase tracking-widest">Premium Status</h4>
             </div>
             <p className="text-xs text-white/60 leading-relaxed mb-6">
                Your subscription to <strong>{state.subscriptionTier}</strong> is active. You have unlimited neural processing power.
             </p>
             <Link 
              to="/premium"
              className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all text-center block"
             >
                Manage Plan
             </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-12">
            <section>
              <div className="flex items-center justify-between mb-8">
                 <div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold italic tracking-tight mb-2">Flavor <span className="accent-text">Mapping.</span></h2>
                    <p className="text-white/40 text-sm">Fine-tune how our AI interprets your unique palate.</p>
                 </div>
              </div>
              <TasteDNAProfile onUpdate={(dna) => setState(prev => ({ ...prev, tasteDNA: dna }))} />
            </section>

            <section>
              <div className="flex items-center justify-between mb-8">
                 <div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold italic tracking-tight mb-2">Recent <span className="accent-text">Activity.</span></h2>
                    <p className="text-white/40 text-sm">Your most recently generated culinary architecture.</p>
                 </div>
                 <Link to="/library" className="text-xs font-black uppercase tracking-widest text-brand-accent hover:underline">View All</Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedRecipes.slice(0, 2).map((recipe) => (
                  <div key={recipe.id} className="glass p-6 group hover:translate-x-1 transition-all duration-500">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                         <img src={recipe.imageUrl || `https://picsum.photos/seed/${recipe.id}/200`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt={recipe.name} />
                      </div>
                      <div className="flex-1 min-w-0">
                         <h4 className="font-bold text-lg leading-tight mb-2 truncate">{recipe.name}</h4>
                         <div className="flex items-center gap-4 text-white/40 font-bold uppercase tracking-widest text-[9px]">
                            <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {recipe.cookingTime}</div>
                            <div className="text-brand-accent">Generated 2hrs ago</div>
                         </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
        </div>
      </div>
    </div>
  );
}

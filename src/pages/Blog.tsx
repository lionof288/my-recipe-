import { motion } from "motion/react";
import { ArrowRight, Clock, User, Tag } from "lucide-react";

const posts = [
  {
    title: "The Alchemy of Spice: Why AI Loves Cardamom",
    excerpt: "Exploring the compound-level logic behind our latest flavor updates and why cardamom is the secret to neural success.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800",
    date: "May 5, 2026",
    author: "Arslan Ramzan",
    category: "AI Trends"
  },
  {
    title: "10 Tips for Professional Plating with AI",
    excerpt: "How to use our new 'Visual Presentation' module to make your home-cooked meals look like museum pieces.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    date: "Apr 28, 2026",
    author: "Chef AI",
    category: "Guides"
  },
  {
    title: "Sustainability in the age of Algorithms",
    excerpt: "Deep dive into our Anti-Waste module and how collective data is reducing globally discarded ingredients.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    date: "Apr 20, 2026",
    author: "Eco Module",
    category: "Sustainability"
  }
];

export default function Blog() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-24">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 italic tracking-tight">
            Culinary <span className="accent-text">Insights.</span>
          </h1>
          <p className="text-white/40 text-lg">
            Thoughts on the intersection of artificial intelligence, gastronomy, and sustainable living.
          </p>
        </div>
        <div className="flex gap-4">
           {["Trends", "Guides", "Tech", "Stories"].map((cat) => (
             <button key={cat} className="px-6 py-2 rounded-full bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:border-white/20 transition-all">
               {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {posts.map((post, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
             <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 relative">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  alt={post.title} 
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[9px] font-black uppercase tracking-widest text-brand-accent">
                   {post.category}
                </div>
             </div>
             
             <div className="space-y-4">
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                   <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.date}</div>
                   <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {post.author}</div>
                </div>
                <h3 className="text-2xl font-display font-bold leading-tight group-hover:text-brand-accent transition-colors">{post.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
                   {post.excerpt}
                </p>
                <div className="pt-4 flex items-center gap-2 text-white/20 text-[10px] font-black uppercase tracking-widest group-hover:text-brand-accent group-hover:gap-4 transition-all">
                   Read Full Transmission <ArrowRight className="w-4 h-4" />
                </div>
             </div>
          </motion.article>
        ))}
      </div>

      {/* Featured Long-form */}
      <section className="mt-48 glass p-12 md:p-24 rounded-[4rem] relative overflow-hidden group">
         <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
            <div>
               <span className="text-brand-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">In-Depth Exploration</span>
               <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 italic tracking-tight leading-tight">
                 Beyond the Plate: The <span className="accent-text">Socio-Economic</span> Impact of AI in Home Kitchens.
               </h2>
               <p className="text-white/40 text-sm leading-relaxed mb-12">
                 How automated recipe generation is changing the way households manage budgets, reduce waste, and discover cultural heritage without the traditional barriers of entry.
               </p>
               <button className="px-12 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-brand-accent transition-all">
                  Read Investigation
               </button>
            </div>
            <div className="aspect-square rounded-[3rem] overflow-hidden scale-90 group-hover:scale-100 transition-transform duration-700">
               <img src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" alt="Featured" />
            </div>
         </div>
      </section>
    </div>
  );
}

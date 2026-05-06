import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const rawTestimonials = [
  { name: "Elena Ross", role: "Culinary Enthusiast", content: "Culina AI transformed my pantry staples into a Michelin-star level risotto. The flavor mapping is simply supernatural." },
  { name: "Marcus Chen", role: "Weekend Chef", content: "I told the AI I had leftover kimchi and a steak. It gave me a Korean-fusion masterpiece that my family is still talking about." },
  { name: "Sarah Jenkins", role: "Nutritionist", content: "The way it respects dietary boundaries while maintaining gourmet complexity is impressive. It's my go-to for client meal inspiration." },
  { name: "David V.", role: "Home Cook", content: "The 'Remix' feature is a game changer. I take a basic pasta recipe and turn it into something 'Avant-Garde' with one click." },
  { name: "Aria Thorne", role: "Food Blogger", content: "The visual presentation suggestions help me plate my dishes like a professional. My engagement has skyrocketed!" },
  { name: "Liam O'Neill", role: "Tech Lead", content: "As someone who forgets to grocery shop, the 'Fridge Scanner' is a life saver. Minimal effort, maximum flavor." },
  { name: "Sofia Garcia", role: "Student", content: "Budget cooking doesn't have to be boring. Culina finds the best ways to use simple ingredients for complex tastes." },
  { name: "James Wilson", role: "Father of Three", content: "Meal planning used to take hours. Now it takes seconds, and even my pickiest kids love the results." },
  { name: "Nora Kim", role: "Vegan Baker", content: "The AI's understanding of texture and plant-based substitutions is actually better than most cookbooks I own." },
  { name: "Oliver Smith", role: "Fitness Coach", content: "Tracking macros while eating gourmet? Culina makes it effortless. The precision is unmatched." },
  { name: "Emma Lou", role: "Pastry Artist", content: "It suggested a pinch of smoked salt in my chocolate lava cake - absolute genius. It thinks differently." },
  { name: "Ryan T.", role: "Busy Professional", content: "I finally stopped ordering takeout. I can make a 15-minute meal that tastes like an hour of work." },
  { name: "Chloe Bennett", role: "Art Director", content: "The UI is as beautiful as the recipes it generates. A truly premium cooking experience." },
  { name: "Zane Malik", role: "Flavor Chemist", content: "Technically sound recommendations. The aromatic pairings the AI suggests are chemically spot on." },
  { name: "Isla Fisher", role: "Adventurer", content: "I used it to prep meals for my hiking trip. Nutrient-dense and delicious even in the wild." }
];

// Duplicate and shuffle to simulate 70+ unique-feeling entries
const testimonials = [...rawTestimonials, ...rawTestimonials, ...rawTestimonials, ...rawTestimonials, ...rawTestimonials]
  .map((t, i) => ({ ...t, id: i, avatar: `https://i.pravatar.cc/150?u=user${i % 40}` }));

const row1 = testimonials.slice(0, 35);
const row2 = testimonials.slice(35, 70);

export default function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic tracking-tight leading-tight">
              Loved by <span className="accent-text">70,000+</span> <br /> 
              Taste Makers.
            </h2>
            <p className="text-white/40 text-lg">
              Our community is redefining the kitchen experience with AI-driven culinary precision.
            </p>
          </div>
          <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
             <div className="flex -space-x-3">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={`https://i.pravatar.cc/100?u=avatar${i}`} className="w-8 h-8 rounded-full border-2 border-brand-bg object-cover" alt="User" />
              ))}
            </div>
            <div className="ml-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-brand-accent text-brand-accent" />)}
              </div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Trusted Excellence</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Row 1: Left to Right */}
        <div className="flex overflow-hidden group">
          <motion.div 
            animate={{ x: [0, -2000] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...row1, ...row1].map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex overflow-hidden group">
          <motion.div 
            animate={{ x: [-2000, 0] }}
            transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...row2, ...row2].map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Visual Overlay Gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-brand-bg to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand-bg to-transparent z-10" />
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: any, key?: string }) {
  return (
    <div className="w-[380px] flex-shrink-0 glass p-8 group/card hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />
          ))}
        </div>
        <Quote className="w-8 h-8 text-white/5 group-hover/card:text-brand-accent/20 transition-colors" />
      </div>
      
      <p className="text-white/70 text-sm leading-relaxed italic whitespace-normal h-[72px] overflow-hidden line-clamp-3">
        "{testimonial.content}"
      </p>
      
      <div className="mt-8 flex items-center gap-4 border-t border-white/5 pt-6">
        <img 
          src={testimonial.avatar} 
          className="w-10 h-10 rounded-xl object-cover grayscale group-hover/card:grayscale-0 transition-all duration-500" 
          alt={testimonial.name} 
        />
        <div>
          <h4 className="text-sm font-bold text-white group-hover/card:text-brand-accent transition-colors">{testimonial.name}</h4>
          <p className="text-[10px] uppercase tracking-widest text-white/30">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

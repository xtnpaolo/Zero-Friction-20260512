import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";

const TooltipTerm = ({ term, definition }: { term: string; definition: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <span 
      className="relative inline-block border-b border-brand/40 text-brand hover:bg-brand/10 hover:border-brand hover:shadow-[0_0_10px_rgba(0,240,255,0.1)] transition-heavy cursor-help pb-0.5 px-0.5 rounded-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      {term}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 md:w-80 p-5 bg-[#050505] border border-white/20 shadow-[0_15px_40px_rgba(0,240,255,0.1)] text-white text-sm font-sans font-light leading-relaxed pointer-events-none text-left"
          >
            <span className="block text-[10px] text-brand font-bold uppercase tracking-[0.2em] mb-3 border-b border-white/10 pb-2">
              // NO-BS TRANSLATION
            </span>
            {definition}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};

export const BabushkaEcosystem = () => {
  const [activeIndex, setActiveIndex] = useState<number>(1);

  const layers = [
    {
      id: "01",
      label: "The Shell",
      title: "Story & Audience Acquisition",
      content: (
        <div className="space-y-6 text-lg md:text-xl text-white/70 font-light leading-relaxed">
          <p>
            We don't do traditional lead gen or rely on rented land. We build <TooltipTerm term="Podcast Funnels" definition="We use a podcast to silently sell your high-ticket offer while making you look famous." />.
          </p>
          <p>
            You sit down, have a conversation, and we extract a high-converting narrative. This builds an impassable moat of trust and directs high-LTV clients to your front door before they even realize they've been pitched.
          </p>
        </div>
      ),
    },
    {
      id: "02",
      label: "The Engine",
      title: "Zero Friction Infrastructure",
      content: (
        <div className="space-y-6 text-lg md:text-xl text-white/70 font-light leading-relaxed">
          <p>
            Once attention is captured, it hits a wall of efficiency. We implement <TooltipTerm term="Agentic Workflows" definition="AI that actually does the repetitive work you hate, saving you tens of thousands in payroll." /> that extract your business brain into an automated system.
          </p>
          <p>
            Your leads are nurtured, your calendar fills, and your daily operations are overseen by a <TooltipTerm term="CAIO Integration" definition="A Chief AI Officer system that runs your operations 24/7 without asking for days off." />. You no longer fly blind; you get complete <TooltipTerm term="Data Visibility" definition="Knowing exactly which ads make you money and which ones are burning cash." /> across your empire.
          </p>
        </div>
      ),
    },
    {
      id: "03",
      label: "The Core",
      title: "M&A & The Exit Strategy",
      content: (
        <div className="space-y-6 text-lg md:text-xl text-white/70 font-light leading-relaxed">
          <p>
            You don't just own a business anymore; you own a sovereign fortress. The ecosystem is fully automated, highly profitable, and entirely decoupled from your personal time.
          </p>
          <p>
            This is the ultimate <TooltipTerm term="M&A Exit Strategy" definition="Building the business to run without you, so you can sell it to a private equity firm for a massive multiple and walk away." />. You shift from being a hands-on operator to a capital allocator holding a turn-key enterprise ready for a high-multiple acquisition.
          </p>
        </div>
      ),
    }
  ];

  return (
    <section id="ecosystem" className="py-32 bg-base relative overflow-hidden">
      {/* Background Dots */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
      <div className="absolute right-0 top-1/4 w-[800px] h-[800px] bg-brand/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 space-y-4"
        >
          <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-2 block">System Architecture</span>
          <h2 className="text-5xl md:text-6xl font-display font-medium tracking-tight uppercase">The Babushka Protocol</h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mt-6 border-l-2 border-white/10 pl-6">
            A nested architecture. We solve the outer layer to fund the inner layer, until you reach the core: pure sovereign equity.
          </p>
        </motion.div>

        <div className="space-y-4 md:space-y-6 relative">
          {layers.map((layer, index) => {
            const isActive = activeIndex === index;
            // Architectural indenting based on index (0, 1, 2)
            const indentClass = index === 0 ? "ml-0" : index === 1 ? "ml-0 md:ml-8" : "ml-0 md:ml-16";
            
            return (
              <motion.div 
                key={layer.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`${indentClass}`}
              >
                <div 
                  className={`
                    group border transition-heavy cursor-pointer overflow-hidden
                    ${isActive ? 'bg-[#0a0a0a] border-brand shadow-[0_0_50px_rgba(0,240,255,0.05)] scale-[1.01] -translate-y-1' : 'bg-transparent border-white/10 hover:border-white/30 hover:bg-[#0a0a0a] hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,240,255,0.05)]'}
                  `}
                >
                  {/* Header */}
                  <div 
                    onClick={() => setActiveIndex(isActive ? -1 : index)}
                    className="flex items-center justify-between p-6 md:p-8 select-none"
                  >
                    <div className="flex items-center gap-6 md:gap-12">
                      <span className={`font-display text-lg md:text-2xl font-bold tracking-widest transition-heavy ${isActive ? 'text-brand' : 'text-white/30 group-hover:text-white/50'}`}>
                        {layer.id}
                      </span>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-1 font-sans font-bold transition-heavy">
                          {layer.label}
                        </div>
                        <h3 className={`text-2xl md:text-4xl font-display font-medium uppercase tracking-tight transition-heavy ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white/90'}`}>
                          {layer.title}
                        </h3>
                      </div>
                    </div>
                    <div className={`w-12 h-12 flex items-center justify-center border transition-heavy ${isActive ? 'border-brand bg-brand/10 text-brand' : 'border-white/10 text-white/40 group-hover:border-white/30 group-hover:text-white group-hover:scale-105'}`}>
                      <Plus className={`w-6 h-6 transition-heavy ${isActive ? 'rotate-45' : ''}`} />
                    </div>
                  </div>

                  {/* Content Body */}
                  <motion.div
                    initial={false}
                    animate={{ 
                      height: isActive ? "auto" : 0, 
                      opacity: isActive ? 1 : 0
                    }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    onAnimationComplete={() => {
                        // Keep overflow visible after opening so tooltips aren't clipped
                        const element = document.getElementById(`layer-content-${layer.id}`);
                        if (element && isActive) element.style.overflow = "visible";
                    }}
                    onAnimationStart={() => {
                        // Re-enable overflow hidden when closing/opening
                        const element = document.getElementById(`layer-content-${layer.id}`);
                        if (element) element.style.overflow = "hidden";
                    }}
                    id={`layer-content-${layer.id}`}
                  >
                    <div className="p-6 md:p-8 pt-0 md:pt-0 md:ml-[5.5rem] border-t border-white/5 md:border-none mt-4 md:mt-0">
                      <div className="p-6 md:p-10 bg-black border border-white/5 relative">
                        {/* Decorative corner indicator */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-brand"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-brand"></div>
                        
                        {layer.content}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

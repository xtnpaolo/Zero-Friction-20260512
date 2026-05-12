import { motion, AnimatePresence } from "motion/react";
import { Play, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export const VSLManifesto = () => {
  const [showCTA, setShowCTA] = useState(false);
  const [progress, setProgress] = useState(0);

  // Simulated progress for the demo (normally tied to video time)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 500);

    // Fade in CTA after a delay (e.g. 5 seconds for demo, requested 2 mins)
    const ctaTimer = setTimeout(() => {
      setShowCTA(true);
    }, 8000);

    return () => {
      clearInterval(timer);
      clearTimeout(ctaTimer);
    };
  }, []);

  const pipeline = [
    { label: "Capture", min: 0 },
    { label: "Architecture", min: 25 },
    { label: "Engineering", min: 50 },
    { label: "Monetize", min: 75 },
    { label: "Agency", min: 95 },
  ];

  return (
    <section id="manifesto-vault" className="relative py-32 bg-base min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Dots from design */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="container mx-auto px-6 space-y-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-6 block">Ground Zero Protocol</span>
          <h2 className="text-5xl md:text-6xl font-display font-medium tracking-tight uppercase">Manifesto Vault</h2>
        </motion.div>

        {/* Theatre Mode Container */}
        <div className="relative flex flex-col items-center group">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full max-w-5xl aspect-video bg-black border border-white/20 shadow-[0_0_150px_rgba(0,240,255,0.05)] flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-transparent"></div>
            
            <div className="w-20 h-20 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:border-brand group-hover:shadow-[0_0_50px_rgba(0,240,255,0.4)] transition-heavy cursor-pointer">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-white border-b-[12px] border-b-transparent ml-2 transition-heavy group-hover:scale-105"></div>
            </div>

            {/* In-player progress */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
              <motion.div 
                className="h-full bg-brand" 
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="absolute top-6 right-6 text-[10px] uppercase tracking-widest text-white/40 font-display">
              Theatre Mode Active
            </div>
          </motion.div>

          {/* Indicators below player as seen in design */}
          <div className="flex flex-col items-center gap-6 mt-12">
            <div className="flex gap-4">
              <div className="w-2 h-2 rounded-full bg-brand"></div>
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-display">Sovereignty Path Sequence</span>
          </div>
        </div>

        {/* Pipeline Infographic - keeping functional but updating theme */}
        <div className="max-w-4xl mx-auto w-full pt-12 border-t border-white/5">
          <div className="grid grid-cols-5 gap-8">
            {pipeline.map((step, i) => (
              <div key={step.label} className="space-y-4">
                <div className="relative h-[1px] bg-white/10 overflow-hidden">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progress >= step.min ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-brand origin-left"
                  />
                </div>
                <span className={`text-[9px] font-display uppercase tracking-widest transition-colors duration-500 block ${progress >= step.min ? 'text-brand' : 'text-white/20'}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Delayed CTA - matching design button style */}
        <div className="h-24 flex justify-center items-center">
          <AnimatePresence>
            {showCTA && (
              <motion.button
                id="cta-vsl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="group relative px-12 py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm transition-heavy hover:bg-brand hover:translate-x-2 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,240,255,0.3)]"
              >
                <span className="relative z-10 transition-heavy">Secure Your Architecture</span>
                <div className="absolute -right-2 -bottom-2 w-full h-full border border-white/20 -z-0 group-hover:right-0 group-hover:bottom-0 transition-heavy"></div>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

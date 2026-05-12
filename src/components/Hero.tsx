import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Ripple } from "./Ripple";

export const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-base"
    >
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 w-full grid grid-cols-12 gap-0"
      >
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-center px-12 py-24 order-2 lg:order-1">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-6"
          >
            Ground Zero Protocol
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-7xl md:text-[100px] leading-[0.85] font-black tracking-tighter mb-8 uppercase"
          >
            YOU ARE <br />
            <span className="text-white/20">ATTENTION</span> <br />
            RICH.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-xl text-white/60 max-w-lg font-light leading-relaxed mb-12 border-l-2 border-brand pl-6"
          >
            You are attention rich but physically poor. We build the infrastructure 
            to monetize your story and build your agency without the friction 
            of a traditional machine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <button 
              id="cta-hero"
              className="w-fit group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm transition-heavy hover:bg-brand hover:translate-x-2 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,240,255,0.3)]"
            >
              <span className="relative z-10 transition-heavy">Reclaim Your Agency</span>
              <div className="absolute -right-2 -bottom-2 w-full h-full border border-white/20 -z-0 group-hover:right-0 group-hover:bottom-0 transition-heavy"></div>
            </button>
          </motion.div>
        </div>

        <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center bg-surface border-l border-white/5 order-1 lg:order-2 min-h-[400px] overflow-hidden">
          <Ripple mainCircleSize={120} numCircles={6} className="opacity-60" />
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
          {/* Abstract placeholder visual - reused from previous but updated styling */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-full max-w-[420px] aspect-video bg-black border border-white/20 shadow-[0_0_100px_rgba(0,240,255,0.1)] flex items-center justify-center group overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-brand/10 to-transparent"></div>
             <div className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-2"></div>
             </div>
             <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                <div className="h-full bg-brand w-1/3"></div>
             </div>
             <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-white/40 font-display">Hero Visual</div>
          </motion.div>
          
          <div className="absolute bottom-12 right-0 left-0 flex flex-col items-center gap-4">
             <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-brand"></div>
                <div className="w-2 h-2 rounded-full bg-white/20"></div>
                <div className="w-2 h-2 rounded-full bg-white/20"></div>
             </div>
             <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-display">System Status IDLE</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

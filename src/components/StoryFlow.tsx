import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export const StoryFlow = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  const opacity2 = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.5], [50, 0]);

  const scale = useTransform(scrollYProgress, [0.6, 0.8], [0.8, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="relative bg-base min-h-[300vh]">
      {/* Background elements */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,229,255,0.03)_0%,_transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Step 1: Ground Zero */}
        <div className="min-h-screen flex flex-col justify-center">
          <motion.div style={{ opacity: opacity1, y: y1 }} className="max-w-3xl space-y-6">
            <span className="text-brand font-display uppercase tracking-widest text-xs">Origin // Ground Zero</span>
            <h3 className="text-5xl md:text-7xl font-display font-medium tracking-tight leading-none">
              WHEN YOU LAND IN <br />
              <span className="text-white/20 italic">GROUND ZERO</span>
            </h3>
            <p className="text-xl text-white/50 font-light leading-relaxed max-w-xl">
              Everything you built is gone. The status, the followers, the attention. 
              You realize that without infrastructure, you were just a landlord 
              on someone else's platform.
            </p>
          </motion.div>
        </div>

        {/* Step 2: The realization */}
        <div className="min-h-screen flex flex-col justify-center items-end text-right">
          <motion.div style={{ opacity: opacity2, y: y2 }} className="max-w-3xl space-y-6">
            <span className="text-brand font-display uppercase tracking-widest text-xs">02 / The Friction Point</span>
            <h3 className="text-5xl md:text-7xl font-display font-medium tracking-tight leading-none">
              THE HARD <br />RE-ENTRY
            </h3>
            <p className="text-xl text-white/50 font-light leading-relaxed max-w-xl ml-auto">
              Real agency isn't rented attention. It's the engineering behind the story. 
              We remove the friction between your vision and the market's realization of it.
            </p>
          </motion.div>
        </div>

        {/* Step 3: Zero Friction */}
        <div className="min-h-screen flex flex-col justify-center items-center text-center">
          <motion.div style={{ opacity: opacity3, scale }} className="max-w-4xl space-y-8">
            <span className="text-brand font-display uppercase tracking-widest text-xs">Destination // Zero Friction</span>
            <h3 className="text-6xl md:text-9xl font-display font-bold tracking-tighter leading-[0.8]">
              ZERO <br />FRICTION
            </h3>
            <div className="pt-12">
              <p className="text-2xl text-white/80 font-light leading-relaxed max-w-2xl mx-auto italic">
                "Infrastructure is the only way to turn attention into a fortress."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

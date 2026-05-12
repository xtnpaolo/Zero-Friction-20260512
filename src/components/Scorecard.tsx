import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Star, Play, X } from "lucide-react";

type Question = {
  id: string;
  title: string;
  subtitle: string;
  options: { label: string; value: string }[];
};

const questions: Question[] = [
  {
    id: "q1",
    title: "What describes your current operational reality?",
    subtitle: "Be brutally honest. We can't fix what we can't see.",
    options: [
      { label: "I am the primary bottleneck.", value: "founder_bottleneck" },
      { label: "My team is drowning in manual work.", value: "team_overwhelmed" },
      { label: "We have zero reliable data visibility.", value: "no_data" },
      { label: "We're growing, but it feels chaotic.", value: "chaotic_growth" },
    ],
  },
  {
    id: "q2",
    title: "What is your biggest broken lever right now?",
    subtitle: "Where is the friction costing you the most revenue?",
    options: [
      { label: "Client Intake & Onboarding", value: "intake" },
      { label: "Fulfillment & Service Delivery", value: "fulfillment" },
      { label: "Lead Nurture & Sales Follow-up", value: "sales" },
      { label: "I'm holding the entire structure together.", value: "everything" },
    ],
  },
  {
    id: "q3",
    title: "If you walked away for two weeks, what happens?",
    subtitle: "The true test of infrastructure.",
    options: [
      { label: "The business immediately halts.", value: "halts" },
      { label: "Revenue drops significantly.", value: "revenue_drop" },
      { label: "The team scrambles but survives.", value: "survives" },
      { label: "Nothing. It runs itself.", value: "sovereign" },
    ],
  }
];

export const Scorecard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const isFinalStep = currentStep === questions.length;

  const handleOptionSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setDirection(1);
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, 400); // Small delay to show the selection state
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <section id="intake" className="py-32 bg-base relative overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* Header */}
        {!isFinalStep && (
          <div className="mb-16 flex items-center justify-between">
            <div>
              <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-2 block">Diagnostic Sequence</span>
            </div>
            
            {/* Game-like Progress */}
            <div className="flex gap-2">
              {questions.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-2 transition-all duration-500 rounded-none ${
                    idx === currentStep ? 'w-12 bg-brand shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 
                    idx < currentStep ? 'w-6 bg-white/40' : 'w-6 bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="min-h-[500px] flex flex-col justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            {!isFinalStep ? (
              <motion.div
                key={currentStep}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="w-full"
              >
                <div className="mb-12">
                  <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-4 leading-tight uppercase">
                    {questions[currentStep].title}
                  </h2>
                  <p className="text-xl text-white/50 font-light border-l-2 border-brand/50 pl-4 py-1">
                    {questions[currentStep].subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {questions[currentStep].options.map((option) => {
                    const isSelected = answers[questions[currentStep].id] === option.value;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleOptionSelect(questions[currentStep].id, option.value)}
                        className={`
                          group relative flex items-center p-6 md:p-8 text-left transition-heavy border
                          ${isSelected 
                            ? 'bg-brand/10 border-brand shadow-[0_0_30px_rgba(0,240,255,0.15)] scale-[1.02] -translate-y-1' 
                            : 'bg-black border-white/10 hover:border-white/30 hover:bg-[#0a0a0a] hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,240,255,0.08)]'
                          }
                        `}
                      >
                        {/* Decorative corner */}
                        <div className={`absolute top-0 left-0 w-3 h-3 border-t border-l transition-heavy ${isSelected ? 'border-brand' : 'border-transparent group-hover:border-brand/40'}`}></div>
                        
                        <div className="flex-1">
                          <span className={`text-xl md:text-2xl font-display font-medium tracking-tight transition-heavy ${isSelected ? 'text-brand' : 'text-white/80 group-hover:text-white'}`}>
                            {option.label}
                          </span>
                        </div>
                        
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-heavy ${isSelected ? 'border-brand bg-brand text-black scale-110 shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'border-white/20 text-transparent group-hover:border-white/40 group-hover:scale-105'}`}>
                          {isSelected ? <CheckCircle2 className="w-5 h-5" /> : <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white/80" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="final"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="w-full grid lg:grid-cols-5 gap-12 lg:gap-20 items-center"
              >
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Target Acquired</span>
                    <h2 className="text-5xl font-display font-bold uppercase tracking-tight leading-none mb-6">
                      Let's Build The Architecture.
                    </h2>
                    <p className="text-lg text-white/60 font-light leading-relaxed">
                      We've identified the friction. Now it's time to engineer the solution. Secure your strategy session directly with our lead architects.
                    </p>
                  </div>

                  <div className="space-y-6 pt-8 border-t border-white/10 relative">
                    <div className="flex gap-2">
                       <Star className="w-4 h-4 fill-brand text-brand" />
                       <Star className="w-4 h-4 fill-brand text-brand" />
                       <Star className="w-4 h-4 fill-brand text-brand" />
                       <Star className="w-4 h-4 fill-brand text-brand" />
                       <Star className="w-4 h-4 fill-brand text-brand" />
                    </div>
                    <blockquote className="text-xl font-display font-medium italic text-white/90">
                      "Chris helped us build better UI, backend systems, and chat workflows. The impact on our users was immediate and measurable."
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white/40 font-display font-bold">
                          G
                        </div>
                        <div>
                          <div className="font-bold text-sm uppercase tracking-wider text-white">Yoav Tourel</div>
                          <div className="text-xs text-brand uppercase tracking-widest">Guesty</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsVideoOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 border border-brand/30 rounded-full hover:bg-brand/20 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] text-xs font-bold uppercase tracking-widest text-brand transition-heavy"
                      >
                        <Play className="w-3 h-3 fill-current" /> Watch
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="bg-black border border-white/10 p-2 brutalist-border relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand/20 to-transparent opacity-0 group-hover:opacity-100 transition-duration-500 blur-sm -z-10"></div>
                    <div className="bg-[#0a0a0a] p-8 md:p-12 relative z-10 flex flex-col items-center justify-center min-h-[400px] border border-white/5">
                      <div className="text-center w-full max-w-sm space-y-6">
                        <div className="w-16 h-16 bg-white/5 flex items-center justify-center mx-auto mb-6 rounded-full border border-white/10">
                           <div className="w-8 h-8 rounded-full border-2 border-brand/50 border-t-brand animate-spin"></div>
                        </div>
                        <h3 className="text-2xl font-display font-bold uppercase tracking-tight">Initiate Connect</h3>
                        <p className="text-sm text-white/50">
                          Terminal access granted. Select your designated operational deployment window.
                        </p>
                        <button className="w-full group/btn relative px-8 py-4 bg-brand text-black font-bold uppercase tracking-[0.2em] text-sm mt-8 transition-heavy hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)]">
                          <span className="relative z-10 flex items-center justify-center gap-3 transition-heavy">
                            Open Calendar <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-heavy" />
                          </span>
                          <div className="absolute -right-2 -bottom-2 w-full h-full border border-brand/40 -z-0 group-hover/btn:right-0 group-hover/btn:bottom-0 transition-heavy"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-6"
             onClick={() => setIsVideoOpen(false)}
          >
             <button className="absolute top-8 right-8 text-white/50 hover:text-white hover:scale-125 transition-heavy hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
               <X className="w-8 h-8" />
             </button>
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               onClick={e => e.stopPropagation()}
               className="relative w-full max-w-sm aspect-[9/16] bg-surface brutalist-border overflow-hidden shadow-2xl"
             >
               <iframe 
                 src="https://www.youtube.com/embed/riyqSMkdLeI?autoplay=1"
                 className="absolute inset-0 w-full h-full"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                 allowFullScreen
               />
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

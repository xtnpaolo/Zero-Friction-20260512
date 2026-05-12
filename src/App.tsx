import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Hero } from "./components/Hero";
import { StoryFlow } from "./components/StoryFlow";
import { BabushkaEcosystem } from "./components/BabushkaEcosystem";
import { Scorecard } from "./components/Scorecard";
import { VSLManifesto } from "./components/VSLManifesto";
import { SalesCopy } from "./components/SalesCopy";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const vault = document.getElementById("manifesto-vault");
        if (vault) {
          const rect = vault.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setHidden(true);
          } else {
            setHidden(false);
          }
        }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.nav 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-12 py-8 border-b border-white/10 transition-all ${
            scrolled ? "bg-base/80 backdrop-blur-md py-4" : "bg-transparent"
          }`}
        >
          <div className="text-xl font-black tracking-widest">ZERO FRICTION</div>
          <div className="flex gap-8 items-center">
            <span className="hidden md:inline text-[10px] uppercase tracking-[0.3em] text-white/40">
              Infrastructure for Founder Lead Businesses & Creators
            </span>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <div className="w-1 bg-brand h-4 animate-pulse"></div>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="bg-base text-white min-h-screen flex flex-col font-sans thick-frame">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div id="story">
          <StoryFlow />
        </div>
        <BabushkaEcosystem />
        <Scorecard />
        <div id="vault">
          <VSLManifesto />
        </div>
        <SalesCopy />
      </main>
      <footer className="h-32 border-t border-white/10 grid grid-cols-3 divide-x divide-white/10 shrink-0">
        <div className="flex flex-col justify-center px-12">
          <span className="text-[10px] uppercase tracking-widest text-white/30 mb-2">01. Extraction</span>
          <div className="h-1 w-full bg-white/5">
            <div className="h-full bg-brand w-full"></div>
          </div>
        </div>
        <div className="flex flex-col justify-center px-12">
          <span className="text-[10px] uppercase tracking-widest text-white/30 mb-2">02. Synthesis</span>
          <div className="h-1 w-full bg-white/5">
            <div className="h-full bg-brand w-1/2"></div>
          </div>
        </div>
        <div className="flex flex-col justify-center px-12">
          <span className="text-[10px] uppercase tracking-widest text-white/30 mb-2">03. Sovereignty</span>
          <div className="h-1 w-full bg-white/5"></div>
        </div>
      </footer>
    </div>
  );
}

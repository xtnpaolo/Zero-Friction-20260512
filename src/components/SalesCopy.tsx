import { motion } from "motion/react";
import { ArrowRight, Wrench, Rocket, Briefcase, Zap, ShieldCheck, Clock, CheckCircle2, PhoneCall, ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-white/10 bg-black transition-heavy hover:border-white/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <span className="font-display text-lg md:text-xl font-medium tracking-tight text-white">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand' : 'text-white/40'}`} />
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-6 pt-0 text-white/60 font-light leading-relaxed border-t border-white/5 mt-2">
          {answer}
        </div>
      </motion.div>
    </div>
  );
};

export const SalesCopy = () => {
  return (
    <div className="bg-base relative w-full flex flex-col items-center">
      
      {/* SECTION 2 & 3: Problem & Opportunity */}
      <section className="py-32 w-full max-w-5xl mx-auto px-6 relative">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] block">The Core Problem</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight leading-[0.9]">
              You Don't Have an AI Problem.<br/>
              <span className="text-white/30">You Have a Flow Problem.</span>
            </h2>
            <div className="space-y-4 text-white/60 font-light leading-relaxed">
              <p>
                Here's what nobody tells you: AI isn't hard because it's complicated. It's hard because you're trying to plug a generic tool into a broken workflow. That's like putting a jet engine on a car with flat tires. The engine isn't the issue. The tires are.
              </p>
              <p>
                You've probably tried ChatGPT. Maybe a few automations. Maybe even hired someone to "set it all up." But nothing sticks — because no tool was ever trained on your business, your decisions, or your way of doing things. So you end up back at square one, doing everything manually, watching hours disappear.
              </p>
              <p className="border-l-2 border-brand pl-4 text-white">
                Every hour you spend figuring out AI is an hour you're not spending on the work that actually makes you money. What you need isn't another app. You need a system that was built around you.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 flex flex-col justify-center bg-surface p-8 md:p-12 brutalist-border relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-heavy"></div>
            <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] block relative z-10">The Opportunity</span>
            <h3 className="text-3xl md:text-4xl font-display font-medium tracking-tight uppercase relative z-10">
              What Happens When AI Finally Knows Your Business
            </h3>
            <div className="space-y-4 text-white/60 font-light leading-relaxed relative z-10">
              <p>
                Instead of you learning AI, AI learns you. Through a simple conversation, we extract your exact workflows, your decision-making process, your industry knowledge — and we build an AI agent that replicates it.
              </p>
              <p>
                Picture this: your team has clear, measurable visibility into every part of the business. The repetitive tasks are handled. The follow-ups are automated. The data is right in front of you — no more flying blind. Your staff isn't replaced; they're 10x more effective. And you? You're back to doing the work only you can do.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: Who is this for */}
      <section className="py-24 w-full bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Target Avatars</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase">Who This Is For</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Briefcase, title: "The 'Just Make It Work' Owner", desc: "You run a real business and you don't have time to become an AI expert. You want a custom system deployed and running — and a real human to call if anything breaks." },
              { icon: Wrench, title: "The Hands-On Builder", desc: "You understand the basics and you're ready to build — but you need expert guidance to get across the finish line without wasting weeks on trial and error." },
              { icon: Rocket, title: "The Ambitious Starter", desc: "You're early in your journey, you have more time than budget, and you want to learn the foundations of AI so you can build lean, efficient systems from day one." }
            ].map((persona, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-black border border-white/10 p-8 hover:-translate-y-2 hover:border-brand/50 transition-heavy group"
              >
                <persona.icon className="w-10 h-10 text-brand mb-6 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-heavy" />
                <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-4">{persona.title}</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">{persona.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Value Proposition */}
      <section className="py-32 w-full max-w-6xl mx-auto px-6">
         <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase leading-none mb-6">
              Your Business Runs on Systems. <br/>
              <span className="text-brand">Here's What Happens When Those Systems Actually Work.</span>
            </h2>
         </div>
         <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Zap, title: "STOP FLYING BLIND", desc: "Most business owners have no real visibility into what's happening inside their own operations. You get a clear, measurable picture of your business — financials, marketing, all of it — without digging through spreadsheets." },
              { icon: Briefcase, title: "GET AN ASSISTANT THAT KNOWS YOUR BUSINESS", desc: "Not a generic AI tool. A system trained on your exact workflows, your decisions, your industry knowledge. It handles the repetitive work automatically, so you stay focused on revenue." },
              { icon: Clock, title: "CUT THE TECHNICAL OVERWHELM", desc: "You don't need to learn how AI works. You just need to have a conversation. We extract your knowledge, build the system, and deploy it — fast. No endless back-and-forth." },
              { icon: PhoneCall, title: "REAL HUMAN BACKUP, ALWAYS", desc: "If something breaks, you don't get a support menu. You get a real person on the phone. Any time of day. That's the Zero Friction promise." }
            ].map((prop, i) => (
              <div key={i} className="flex gap-6 items-start p-6 md:p-8 bg-surface border border-white/5 brutalist-border group hover:border-brand/30 transition-heavy">
                <div className="w-12 h-12 shrink-0 bg-brand/10 border border-brand/30 rounded-full flex items-center justify-center group-hover:bg-brand group-hover:text-black transition-heavy text-brand">
                  <prop.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold uppercase tracking-tight mb-3">{prop.title}</h4>
                  <p className="text-white/60 font-light text-sm">{prop.desc}</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* SECTION 7: Origin Story */}
      <section className="py-24 w-full bg-[#050505] border-y border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-brand/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block text-center">The Origin Story</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase text-center mb-12">
            How $300,000 in Hard Lessons Built a System That Actually Works
          </h2>
          
          <div className="space-y-6 text-lg text-white/70 font-light leading-relaxed">
            <p>At one point, Chris Keele was running three businesses at the same time: A cleaning company. A photography business. And an Airbnb operation that eventually grew to 87 high-end apartments in Melbourne's CBD, pulling in $600 to $700 a night per unit.</p>
            <p>On paper, it looked like success. But behind the scenes? It was chaos. Every system was held together by people. And people make mistakes. The real problem was this: there was no single system that could hold all the knowledge, follow every step, and never drop the ball. The bottleneck wasn't the people. It was the process.</p>
            <p>Then AI entered the picture. Not the "replace all your staff overnight" version. The real version — where you take everything you know about your business, everything you've learned the hard way, and you teach an AI to replicate it.</p>
            <div className="p-8 my-8 border-l-4 border-brand bg-brand/5 italic">
              "Chris spent over $30,000 working with high-level mentors. He documented every workflow, every decision tree, every chat flow he had built across a decade of running real businesses. Then he programmed all of it into a foundation that could be tailored to anyone's specific operation."
            </div>
            <p>He deployed it for major tech companies in the hospitality space — Guesty and Uplisting — helping them build better interfaces, backend systems, and chat workflows that actually improved the experience for their users.</p>
            <p className="font-bold text-white uppercase tracking-wider text-xl pt-4">The result was Zero Friction.</p>
          </div>
        </div>
      </section>

      {/* SECTION 8: How it Works */}
      <section className="py-32 w-full max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Deployment Protocol</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase">How It Works</h2>
        </div>

        <div className="space-y-8">
          {[
            { step: "01", title: "The Conversation", desc: "We start with a simple conversation. No forms. No tech setup. Just you telling us how your business runs — and we capture everything." },
            { step: "02", title: "We Build Your System", desc: "We take what we learned and build a custom AI agent around it. One that knows your business, your workflows, and your exact way of doing things. Yours." },
            { step: "03", title: "Rapid Deployment", desc: "Your system goes live fast. It won't be perfect on day one — but it's designed to learn and adapt on its own. You start seeing results while it gets sharper." },
            { step: "04", title: "Your CAIO Takes Over", desc: "We integrate a dedicated Chief AI Officer into your operations. It handles the repetitive work. It reduces human error. And it keeps the experience human." },
            { step: "05", title: "Monitoring + Training", desc: "We don't disappear after launch. We monitor the system, train your team, and give you access to a portal with live videos and screen recordings." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 items-start p-8 bg-[#0a0a0a] border border-white/10 hover:border-brand/50 hover:bg-black transition-heavy group"
            >
              <div className="text-5xl md:text-7xl font-display font-black text-white/5 group-hover:text-brand/20 transition-heavy shrink-0">
                {item.step}
              </div>
              <div className="pt-2 md:pt-4">
                <h3 className="text-2xl font-display font-medium uppercase tracking-tight mb-3 group-hover:text-brand transition-colors">{item.title}</h3>
                <p className="text-white/60 font-light">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 9: Pricing */}
      <section className="py-32 w-full bg-surface border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block">The Investment</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase">Choose Your Architecture</h2>
            <p className="mt-4 text-white/40 uppercase tracking-widest text-xs">Only 3 spots available this month for Done-For-You clients.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            
            {/* Tier 1 */}
            <div className="bg-black border border-white/10 p-8 flex flex-col justify-between">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">Package 1: DIY</span>
                <h3 className="text-2xl font-display font-bold uppercase mt-2 mb-6">Zero Friction Foundations</h3>
                <div className="text-3xl font-light mb-2">$2,500 <span className="text-sm text-white/40">or 3x $1,000</span></div>
                <div className="text-xs text-brand uppercase tracking-widest mb-8 border-b border-white/10 pb-8">Not a subscription.</div>
                
                <ul className="space-y-4 mb-8 text-sm font-light text-white/70">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Full access to guidebooks and templates</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Pre-made prompts and mind maps</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Training on Google Workspaces, Hermes, and Open WebUI</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Access to the exclusive newsletter</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Bonus: AI Mentor Agents</li>
                </ul>
              </div>
              <button className="w-full py-4 border border-white/20 hover:bg-white hover:text-black uppercase text-xs font-bold tracking-widest transition-heavy">
                Build My Own System
              </button>
            </div>

            {/* Tier 2 */}
            <div className="bg-[#050505] border-2 border-brand p-8 relative transform lg:-translate-y-4 shadow-[0_0_50px_rgba(0,240,255,0.05)] flex flex-col justify-between">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand text-black text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1">
                Most Popular
              </div>
              <div>
                <span className="text-brand text-xs font-bold uppercase tracking-[0.2em]">Package 2: Done With You</span>
                <h3 className="text-3xl font-display font-bold uppercase mt-2 mb-6">Zero Friction Accelerator</h3>
                <div className="text-4xl font-bold text-white mb-2">$2,500 <span className="text-sm font-light text-white/40">or 3x $1,000</span></div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-8 border-b border-white/10 pb-8">(Valued at $5,000–$7,000)</div>
                
                <ul className="space-y-4 mb-8 text-sm font-light text-white/90">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> Everything in the Foundations package</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> Live expert guidance through full build</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> 1-on-1 coaching sessions</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> Access to advanced coaching programs</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> Zero Friction Consulting Certificate</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> Bonus: Specialized Mentor Agents + tech suite</li>
                </ul>
              </div>
              <button className="w-full py-5 bg-brand text-black uppercase text-sm font-bold tracking-widest hover:bg-white transition-heavy hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                I Want Expert Guidance
              </button>
            </div>

            {/* Tier 3 */}
            <div className="bg-black border border-white/10 p-8 flex flex-col justify-between">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">Package 3: Done For You</span>
                <h3 className="text-2xl font-display font-bold uppercase mt-2 mb-6">Zero Friction Consulting</h3>
                <div className="text-3xl font-light mb-2">$30,000</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-8 border-b border-white/10 pb-8">Custom Scope</div>
                
                <ul className="space-y-4 mb-8 text-sm font-light text-white/70">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Full custom workflow built & deployed</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> CAIO integrated directly into operations</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Deployed on dedicated machines/cloud</li>
                  <li className="flex items-start gap-3 text-white font-medium"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Real human support 24/7</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Ongoing monitoring & staff training</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" /> Bonus: All Mentor Agents + 1-on-1 access</li>
                </ul>
              </div>
              <button className="w-full py-4 border border-white/20 hover:bg-white hover:text-black uppercase text-xs font-bold tracking-widest transition-heavy">
                Book A Call
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 10 & 11: Guarantee / Vision */}
      <section className="py-24 w-full">
        <div className="max-w-4xl mx-auto px-6 space-y-24">
          <div className="bg-[#050505] border border-brand/30 p-10 md:p-16 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-brand/5 opacity-50"></div>
            <ShieldCheck className="w-16 h-16 text-brand mx-auto mb-8 relative z-10" />
            <h3 className="text-3xl md:text-4xl font-display font-medium uppercase tracking-tight mb-6 relative z-10">You Either See Results — Or You Don't Pay.</h3>
            <p className="text-white/70 font-light leading-relaxed max-w-2xl mx-auto relative z-10">
              If you go through the Zero Friction process and don't feel it delivered real, measurable value to your business — we'll make it right. We stand behind the quality of every system we build. Because we've spent over $300,000 in hard lessons to get this right. And if something ever breaks? You don't get a chatbot. You get a real person on the phone until it's fixed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold uppercase tracking-tight text-white">One Year From Now...</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Picture this. Your team wakes up and everything just... works. The repetitive questions get answered automatically. The data you need is right there. You're not flying blind anymore.
              </p>
            </div>
            <div className="space-y-6 border-l-2 border-white/10 pl-8">
              <h3 className="text-3xl font-display font-bold uppercase tracking-tight text-white/30">Or Alternatively</h3>
              <p className="text-white/40 font-light leading-relaxed">
                What happens if you don't act? The AI landscape keeps moving. Fast. Every week you spend figuring it out on your own is a week your competitors pull ahead. The overwhelm doesn't go away by itself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FAQ */}
      <section className="py-32 w-full bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-brand text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Intel</span>
            <h2 className="text-4xl font-display font-bold tracking-tight uppercase">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { q: "Do I need to be tech-savvy to use this?", a: "No. We extract everything through a simple conversation. You talk, we build. You never have to 'mess with' the AI yourself." },
              { q: "What exactly is an agentic workflow?", a: "It's an AI system trained on your specific business knowledge. It handles repetitive tasks automatically, so your team focuses on work that actually makes money." },
              { q: "What's the difference between the three tiers?", a: "Done For You ($30,000) means we build and run everything. Done With You ($2,500) means we guide you through it. DIY means you get the templates and build at your own pace." },
              { q: "Can I pay in installments?", a: "Yes. The mid-tier option can be split into 3 payments of $1,000 each. No interest, no recurring fees. Just a straightforward split." },
              { q: "What happens if something breaks?", a: "You call a real human. Not a bot, not a support menu. A real person available any time of day to fix it immediately. That is the Zero Friction promise." },
              { q: "Are there any hidden costs?", a: "No. Any extra costs, like LLM token limits or dedicated machines, are laid out upfront before you commit to anything. No surprises at the back end." }
            ].map((faq, i) => <FAQItem key={i} question={faq.q} answer={faq.a} />)}
          </div>
          
          <div className="mt-16 text-center">
            <button className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm transition-heavy hover:bg-brand hover:scale-105">
              Book a Free Strategy Call
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

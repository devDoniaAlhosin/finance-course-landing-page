import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Award, Building2, TrendingUp, ChevronRight, FileCheck, Search, Handshake } from "lucide-react";
const credentials = [{
  icon: Briefcase,
  label: "18+ Years Experience",
  detail: "Real-world experience across investment banking, corporate finance, and private equity"
}, {
  icon: Building2,
  label: "30+ Investment Transactions",
  detail: "Led and advised on deals exceeding EGP 6 billion"
}, {
  icon: TrendingUp,
  label: "M&A and LBO Expert",
  detail: "Mergers & acquisitions, leveraged buyouts, financial restructurings"
}, {
  icon: Award,
  label: "Real Deal Experience",
  detail: "Equity, debt transactions, and project finance advisory"
}];
const expertise = [{
  icon: FileCheck,
  text: "Financial statement analysis and valuation"
}, {
  icon: TrendingUp,
  text: "Corporate financial strategy and recovery planning"
}, {
  icon: Building2,
  text: "Direct investment and portfolio management"
}, {
  icon: Search,
  text: "Due diligence and risk assessment"
}, {
  icon: Handshake,
  text: "Deal structuring and negotiation"
}];
const InstructorSection = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  return <section id="instructor" className="py-20 md:py-28 bg-secondary/50">
    <div className="container">
      <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }} className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">
          Your Instructor
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
          Meet{" "}
          <span className="glow-underline">Sarah Hany</span>
        </h2>
        <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
          <span className="px-3 py-1 bg-primary/10 rounded-full">Investment Banking</span>
          <span className="px-3 py-1 bg-primary/10 rounded-full">Corporate Finance</span>
          <span className="px-3 py-1 bg-primary/10 rounded-full">Private Equity</span>
        </div>
      </motion.div>

      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="relative">
            <motion.div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-primary shadow-primary" whileHover={{
              scale: 1.02
            }} transition={{
              type: "spring",
              stiffness: 300
            }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <motion.div className="w-32 h-32 rounded-full bg-primary-foreground/20 mx-auto mb-4 flex items-center justify-center" whileHover={{
                    scale: 1.1,
                    rotate: 5
                  }} transition={{
                    type: "spring",
                    stiffness: 300
                  }}>
                    <span className="text-5xl font-bold">SH</span>
                  </motion.div>
                  <h3 className="text-2xl font-bold">SARAH HANY</h3>
                  <p className="text-primary-foreground/80 mt-2">
                    Finance & Investment Expert
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground">About Sarah</h3>
              <p className="text-foreground leading-relaxed">Sarah Hany brings over 18 years of real-world experience across investment banking, corporate finance, and private equity.<strong>18 years of real-world experience</strong> across
                investment banking, corporate finance, and private equity.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                He has led and advised on <strong>30+ investment transactions</strong> exceeding
                EGP 6 billion, covering mergers & acquisitions, leveraged buyouts, financial
                restructurings, equity and debt transactions, and project finance advisory.
              </p>
              <p className="text-muted-foreground leading-relaxed">What makes Sarah different is not just the deals he's worked on — but his ability to translate complex financial strategy into practical, actionable decisions that businesses can actually apply.<strong>translate complex financial strategy into practical, actionable decisions</strong> that
                businesses can actually apply.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {credentials.map((cred, index) => <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.3,
                delay: index * 0.1
              }} className="perspective-1000">
                <motion.div className={`relative cursor-pointer transition-all duration-500 preserve-3d ${flippedCard === index ? "rotate-y-180" : ""}`} onClick={() => setFlippedCard(flippedCard === index ? null : index)} whileHover={{
                  scale: 1.05
                }} style={{
                  transformStyle: "preserve-3d"
                }} animate={{
                  rotateY: flippedCard === index ? 180 : 0
                }}>
                  {/* Front */}
                  <div className="flex items-center gap-3 p-6 bg-card rounded-lg shadow-card backface-hidden" style={{
                    backfaceVisibility: "hidden"
                  }}>
                    <cred.icon className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">
                      {cred.label}
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 flex items-center p-3 bg-primary rounded-lg shadow-card backface-hidden" style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)"
                  }}>
                    <span className="text-xs text-primary-foreground">
                      {cred.detail}
                    </span>
                  </div>
                </motion.div>
              </motion.div>)}
            </div>
          </motion.div>
        </div>

        {/* Expertise section */}
        <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.3
        }} className="mt-12 p-6 bg-card rounded-2xl shadow-card">
          <h3 className="text-lg font-bold text-foreground mb-6">His core expertise includes:</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {expertise.map((item, index) => <motion.div key={index} initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: index * 0.1
            }} className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
              <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{item.text}</span>
            </motion.div>)}
          </div>
        </motion.div>
      </div>
    </div>
  </section>;
};
export default InstructorSection;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, TrendingDown, HelpCircle, Calculator, FileQuestion, ChevronDown, Zap, AlertCircle } from "lucide-react";

const painPoints = [
  {
    icon: DollarSign,
    title: "Cash flow looks healthy on paper",
    short: "But the business still feels tight",
    description: "You see positive numbers in reports, but when it comes to actual spending power, the money just isn't there. Something doesn't add up.",
    stat: "67%",
    statLabel: "of managers face this"
  },
  {
    icon: TrendingDown,
    title: "Decisions based on intuition",
    short: "Not financial data",
    description: "You're making critical business decisions without the financial backing to support them. It feels like guessing in the dark.",
    stat: "2.5x",
    statLabel: "higher risk"
  },
  {
    icon: Calculator,
    title: "Pricing feels unclear",
    short: "Underpricing or killing demand?",
    description: "Setting prices is a constant struggle. You're never sure if you're leaving money on the table or pricing yourself out of the market.",
    stat: "40%",
    statLabel: "revenue at risk"
  },
  {
    icon: TrendingDown,
    title: "Costs keep rising",
    short: "Hard to know where the real problem is",
    description: "Expenses are climbing but pinpointing the source is like finding a needle in a haystack. You need clarity on what's really draining resources.",
    stat: "23%",
    statLabel: "avg cost overrun"
  },
  {
    icon: FileQuestion,
    title: "Financial reports exist",
    short: "But no one explains what they mean",
    description: "Reports land on your desk monthly, but they might as well be written in another language. What are these numbers actually telling you?",
    stat: "85%",
    statLabel: "miss key insights"
  },
];

const PainSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="problem" className="py-20 md:py-32 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center"
          >
            <Zap className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-2 rounded-full mb-4">
            The Problem
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
            Every Month, the Numbers Arrive…{" "}
            <span className="relative inline-block">
              <span className="glow-underline">And They Bring Surprises</span>
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary-light to-primary rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Business decisions should be backed by numbers, but many managers are still forced to 
            rely on <span className="text-primary font-semibold">intuition instead of financial clarity</span>.
          </p>
        </motion.div>

        {/* Pain points grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className={`relative p-6 bg-card rounded-3xl border-2 cursor-pointer transition-all duration-500 h-full ${
                  expandedIndex === index 
                    ? "border-primary shadow-2xl shadow-primary/20" 
                    : hoveredIndex === index
                    ? "border-primary/50 shadow-xl shadow-primary/10"
                    : "border-border hover:border-primary/30"
                }`}
              >
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 transition-opacity duration-500"
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                />

                {/* Card number badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary border border-primary/20">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="relative z-10">
                  {/* Icon and stat row */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <motion.div 
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        expandedIndex === index || hoveredIndex === index
                          ? "bg-primary shadow-lg shadow-primary/30"
                          : "bg-primary/10"
                      }`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <point.icon className={`w-7 h-7 transition-colors duration-300 ${
                        expandedIndex === index || hoveredIndex === index
                          ? "text-primary-foreground"
                          : "text-primary"
                      }`} />
                    </motion.div>
                    
                    {/* Stat badge */}
                    <motion.div 
                      className="text-right"
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      <div className="text-2xl font-bold text-primary">{point.stat}</div>
                      <div className="text-xs text-muted-foreground">{point.statLabel}</div>
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mb-2 pr-8">
                    {point.title}
                  </h3>
                  
                  {/* Short description */}
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {point.short}
                  </p>
                  
                  {/* Expand indicator */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">
                      {expandedIndex === index ? "Click to collapse" : "Click to learn more"}
                    </span>
                    <motion.div
                      animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        expandedIndex === index ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                  
                  {/* Expanded content */}
                  <AnimatePresence>
                    {expandedIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-primary/20">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {point.description}
                          </p>
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10"
                          >
                            <p className="text-xs text-primary font-medium flex items-center gap-2">
                              <AlertCircle className="w-4 h-4" />
                              This is costing you money every day
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12 max-w-2xl mx-auto"
        >
          <p className="text-lg text-muted-foreground">
            The result? <span className="text-primary font-semibold">Uncertainty, delayed decisions, and growth that feels riskier than it should be.</span>
          </p>
          <p className="text-muted-foreground mt-4">
            Most business managers don't lack ambition or experience — they lack <span className="font-semibold text-foreground">financial clarity</span>.
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-6"
          >
            <ChevronDown className="w-6 h-6 text-primary mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PainSection;

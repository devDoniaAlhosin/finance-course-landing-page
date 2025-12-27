import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, TrendingUp, Calculator, MessageSquare, BarChart3, CheckCircle } from "lucide-react";

const transformations = [
  {
    icon: FileText,
    text: "Read financial statements with confidence and know how they impact real business decisions",
  },
  {
    icon: TrendingUp,
    text: "Understand cash flow, budgeting, and financial performance without relying on others",
  },
  {
    icon: Calculator,
    text: "Make informed decisions on pricing, costs, and resource allocation",
  },
  {
    icon: MessageSquare,
    text: "Speak the language of finance clearly with your accounting and finance teams",
  },
  {
    icon: BarChart3,
    text: "Connect financial insights to growth, profitability, and risk management",
  },
];

const SolutionSection = () => {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("solution");
      if (section) {
        const rect = section.getBoundingClientRect();
        const inSection = rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;
        setShowFloatingCTA(inSection);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showFloatingCTA) {
      setCtaVisible(true);
      const timer = setTimeout(() => setCtaVisible(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showFloatingCTA]);

  const scrollToEnroll = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="solution" className="py-20 md:py-28 bg-secondary/50 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            The Solution
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            What Makes This Program{" "}
            <span className="glow-underline">Different?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            This program gives you financial clarity. So you can stop reacting to numbers and start using them.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Transformations list */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-muted-foreground mb-8"
            >
              After completing this course, finance will no longer feel complex or intimidating.
              You'll understand what the numbers are telling you, and how to act on them.
            </motion.p>

            <h3 className="text-xl font-bold text-foreground mb-6">What changes for you:</h3>

            <div className="space-y-4">
              {transformations.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 10, boxShadow: "0 10px 30px -10px hsl(274, 65%, 26%, 0.15)" }}
                  className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-card cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground flex-1">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground italic mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary"
            >
              This is not a finance course built for accountants. It's a practical framework designed
              to help business managers think financially, make smarter decisions, and lead with confidence.
            </motion.p>
          </div>

          {/* Instagram Video Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-sm mx-auto relative"
          >
            {/* Instagram branding header */}
            <div className="bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] p-6 rounded-t-2xl flex items-center gap-3">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span className="text-white font-semibold text-sm">Instagram Reel</span>
            </div>

            <div className="rounded-b-2xl overflow-hidden shadow-primary">
              <iframe
                src="https://www.instagram.com/reel/DKu8YIoNp0w/embed"
                className="w-full aspect-[9/16] border-0"
                allowFullScreen
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="cta" size="lg" onClick={scrollToEnroll}>
              Want to Join the Program
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating CTA */}
      <AnimatePresence>
        {showFloatingCTA && ctaVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="hidden md:block fixed bottom-8 right-8 z-40"
          >
            <Button
              variant="cta"
              size="lg"
              className="shadow-primary"
              onClick={scrollToEnroll}
            >
              Join the Program
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SolutionSection;

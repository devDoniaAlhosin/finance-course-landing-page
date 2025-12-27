import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertTriangle, Clock, Sparkles, TrendingDown, DollarSign } from "lucide-react";

const included = [
  "30 hours of practical learning (8 sessions)",
  "19 structured lessons on core finance topics",
  "Real market examples and business scenarios",
  "Practical templates & tools (cash flow, pricing)",
  "Live Q&A sessions with instructor",
  "Hybrid learning model (live + flexible)",
  "Certificate of completion",
  "Talent pool access",
];

const costSlides = [
  {
    title: "Mispricing your products or services",
    cost: "EGP 50,000+",
    description: "Underpricing or overpricing due to unclear cost structures",
  },
  {
    title: "Poor cash flow management",
    cost: "EGP 100,000+",
    description: "Running out of cash because you didn't see the warning signs",
  },
  {
    title: "Delayed business decisions",
    cost: "EGP 200,000+",
    description: "Missing opportunities while waiting for financial clarity",
  },
  {
    title: "Unclear budgets and overspending",
    cost: "EGP 150,000+",
    description: "Costs draining the business month after month",
  },
];

const PricingSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % costSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToEnroll = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Best Investment
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            "Wrong Financial Decisions Cost Far More{" "}
            <span className="glow-underline">Than Any Course"</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Mispricing, poor cash flow management, delayed decisions, or unclear budgets can
            quietly drain a business month after month.
          </p>
        </motion.div>

        {/* Cost of Inaction Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative h-32 bg-destructive/5 rounded-2xl overflow-hidden">
            {costSlides.map((slide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{
                  opacity: activeSlide === index ? 1 : 0,
                  x: activeSlide === index ? 0 : 50
                }}
                transition={{ duration: 0.5 }}
                className={`absolute inset-0 flex items-center p-6 ${activeSlide === index ? "pointer-events-auto" : "pointer-events-none"
                  }`}
              >
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mr-4">
                  <TrendingDown className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{slide.title}</p>
                  <p className="text-2xl font-bold text-destructive">{slide.cost}</p>
                  <p className="text-xs text-muted-foreground">{slide.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Slide indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {costSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${activeSlide === index ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                />
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            This program is designed to help you avoid those mistakes and make confident, informed decisions instead.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative p-8 bg-card rounded-3xl shadow-primary border-2 border-primary">
            <motion.div
              className="absolute -top-4 left-1/2 -translate-x-1/2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-bold rounded-full text-sm shadow-button">
                <Sparkles className="w-4 h-4" />
                Discount 30% — LIMITED PLACES
              </span>
            </motion.div>

            <div className="text-center pt-4 mb-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Finance for Business Managers</h3>
              <p className="text-muted-foreground line-through text-lg">
                EGP 15,500
              </p>
              <motion.div
                className="flex items-baseline justify-center gap-2 mt-2"
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <span className="text-5xl md:text-6xl font-extrabold text-foreground">
                  11,500
                </span>
                <span className="text-2xl font-bold text-muted-foreground">EGP</span>
              </motion.div>
              <p className="text-sm text-muted-foreground mt-2">
                One-time payment • Full access
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {included.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 + 0.1, type: "spring" }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  </motion.div>
                  <span className="text-foreground text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="cta"
                size="xl"
                className="w-full animate-glow-pulse"
                onClick={scrollToEnroll}
              >

                Discount 30% — Join Now
              </Button>
            </motion.div>

            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Limited places available</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 p-4 bg-accent/10 rounded-xl flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              <strong>Risk-free guarantee:</strong> If you don't find value in the first
              session, we'll refund your investment—no questions asked.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;

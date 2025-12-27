import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  BookOpen, 
  FileSpreadsheet, 
  Video, 
  Award, 
  Users, 
  Laptop, 
  BarChart3,
  ChevronDown,
  Check
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "30 Hours of Practical Learning",
    description: "Delivered across 8 focused sessions",
    details: "Each session builds on the previous one, creating a complete understanding of practical finance for business decision-making.",
  },
  {
    icon: BookOpen,
    title: "19 Structured Lessons",
    description: "Covering core finance topics",
    details: "Every lesson includes exercises, examples, and immediately applicable frameworks for business decision-making.",
  },
  {
    icon: BarChart3,
    title: "Real Market Examples",
    description: "Finance concepts tied to actual business scenarios",
    details: "Learn from real-world cases that connect finance theory to practical business applications you can use immediately.",
  },
  {
    icon: FileSpreadsheet,
    title: "Practical Templates & Tools",
    description: "Cash flow tracking sheets, pricing calculators",
    details: "Download and use professional templates that save you hours of work and ensure accuracy in your financial planning.",
  },
  {
    icon: Video,
    title: "Live Q&A Sessions",
    description: "Clarify concepts and discuss real challenges",
    details: "Get your specific questions answered and receive personalized guidance on your unique business challenges.",
  },
  {
    icon: Laptop,
    title: "Hybrid Learning Model",
    description: "Live interaction with flexible access",
    details: "Choose how you learn best—attend live sessions or watch recordings at your own pace.",
  },
  {
    icon: Award,
    title: "Certificate of Completion",
    description: "Validate your new skills",
    details: "A recognized certificate you can add to your LinkedIn profile and resume to showcase your financial acumen.",
  },
  {
    icon: Users,
    title: "Talent Pool Access",
    description: "Continued professional growth",
    details: "Join our network of finance-savvy professionals and access exclusive career opportunities.",
  },
];

const ProgramValueSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="program" className="py-20 md:py-28 bg-secondary/50 relative">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            What You Get
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Real, Usable Value —{" "}
            <span className="glow-underline">Not Just Information</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            This program is designed to deliver practical skills you can apply immediately in meetings, 
            decisions, and long-term business planning.
          </p>
        </motion.div>

        <div className="flex gap-8 max-w-5xl mx-auto">
          {/* Main content */}
          <div className="flex-1 grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <motion.div
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className={`p-6 bg-card rounded-2xl shadow-card cursor-pointer transition-all duration-300 h-full ${
                    expandedIndex === index ? "ring-2 ring-primary" : ""
                  }`}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <motion.div 
                      className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center"
                      whileHover={{ scale: 1.1, backgroundColor: "hsl(274, 65%, 26%)" }}
                    >
                      <feature.icon className="w-7 h-7 text-primary" />
                    </motion.div>
                    <motion.div
                      animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                      className="mt-2"
                    >
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>

                  <AnimatePresence>
                    {expandedIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
                          {feature.details}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Sticky Sidebar (Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block w-72 shrink-0"
          >
            <div className="sticky top-4 p-6 bg-card rounded-2xl shadow-card border border-border">
              <h4 className="font-bold text-foreground mb-4">Here's What's Included</h4>
              <ul className="space-y-3">
                {features.slice(0, 5).map((feature, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-primary" />
                    {feature.title}
                  </motion.li>
                ))}
                <li className="text-sm text-primary font-medium pt-2">
                  + 3 more benefits
                </li>
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full mt-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary-dark transition-colors"
              >
                See Pricing
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramValueSection;

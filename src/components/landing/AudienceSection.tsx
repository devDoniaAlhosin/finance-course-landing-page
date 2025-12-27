import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

const idealFor = [
  "Business owners who want clearer control over their numbers",
  "Startup founders making pricing, hiring, and growth decisions",
  "Managers responsible for budgets, performance, and results",
  "Leaders scaling their business and teams",
  "Professionals who want to understand finance without becoming accountants",
];

const notFor = [
  "Traditional accountants or finance specialists looking for technical depth",
  "Anyone searching for academic or theory-heavy finance content",
];

const AudienceSection = () => {
  return (
    <section id="audience" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Who Is This For
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            This Program is Designed for{" "}
            <span className="glow-underline">Decision Makers</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Professionals who make business decisions — not those who just record them.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-primary-light rounded-2xl"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-primary" />
              Perfect For You If...
            </h3>
            <ul className="space-y-4">
              {idealFor.map((item, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.2, type: "spring" }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  </motion.div>
                  <span className="text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-muted rounded-2xl group"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <XCircle className="w-6 h-6 text-muted-foreground" />
              Not the Best Fit If...
            </h3>
            <ul className="space-y-4">
              {notFor.map((item, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <XCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:animate-pulse" />
                  <span className="text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
            <motion.p 
              className="mt-6 text-sm text-muted-foreground italic"
              whileHover={{ scale: 1.02 }}
            >
              This program focuses on practical application, not accounting certifications.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;

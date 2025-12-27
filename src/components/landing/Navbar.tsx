import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
const navItems = [{
  label: "Problem",
  href: "#problem"
}, {
  label: "Solution",
  href: "#solution"
}, {
  label: "Who It's For",
  href: "#audience"
}, {
  label: "Instructor",
  href: "#instructor"
}, {
  label: "Program",
  href: "#program"
}, {
  label: "Pricing",
  href: "#pricing"
}];
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setIsCompact(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <motion.nav initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.5,
    ease: "easeOut"
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-card" : "bg-transparent"}`}>
      <div className="container">
        <div className={`flex items-center justify-between transition-all duration-300 ${isCompact ? "h-14" : "h-16 md:h-20"}`}>
          <motion.a href="#" className="text-xl font-bold text-primary" whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }}>
            ACADEMY
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(item => <button key={item.label} onClick={() => scrollToSection(item.href)} className="nav-link text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-1">
                {item.label}
              </button>)}
          </div>

          <div className="hidden lg:block">
            <motion.div whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <Button variant="default" size="sm" onClick={() => scrollToSection("#pricing")} className="animate-glow-pulse">
                Enroll Now
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button className="lg:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} whileTap={{
          scale: 0.9
        }}>
            {isMobileMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && <motion.div initial={{
          opacity: 0,
          height: 0
        }} animate={{
          opacity: 1,
          height: "auto"
        }} exit={{
          opacity: 0,
          height: 0
        }} transition={{
          duration: 0.3
        }} className="lg:hidden overflow-hidden border-t border-border bg-background">
              <div className="flex flex-col gap-2 py-4">
                {navItems.map((item, index) => <motion.button key={item.label} initial={{
              opacity: 0,
              x: -20
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: index * 0.05
            }} onClick={() => scrollToSection(item.href)} className="px-4 py-3 text-left text-foreground hover:bg-muted rounded-lg transition-colors">
                    {item.label}
                  </motion.button>)}
                <div className="px-4 pt-2">
                  <Button variant="default" className="w-full" onClick={() => scrollToSection("#pricing")}>
                    Enroll Now
                  </Button>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </motion.nav>;
};
export default Navbar;
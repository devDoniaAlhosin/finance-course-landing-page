import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PainSection from "@/components/landing/PainSection";
import SolutionSection from "@/components/landing/SolutionSection";
import AudienceSection from "@/components/landing/AudienceSection";
import InstructorSection from "@/components/landing/InstructorSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ProgramValueSection from "@/components/landing/ProgramValueSection";
import PricingSection from "@/components/landing/PricingSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <AudienceSection />
      <InstructorSection />
      <TestimonialsSection />
      <ProgramValueSection />
      <PricingSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
};

export default Index;

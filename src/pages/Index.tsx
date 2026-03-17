import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import PainPointsSection from "@/components/landing/PainPointsSection";
import TruthSection from "@/components/landing/TruthSection";
import AuthorSection from "@/components/landing/AuthorSection";
import ScienceSection from "@/components/landing/ScienceSection";
import ProtocolSection from "@/components/landing/ProtocolSection";
import BonusSection from "@/components/landing/BonusSection";
import PricingSection from "@/components/landing/PricingSection";
import AboutSection from "@/components/landing/AboutSection";
import GuaranteeSection from "@/components/landing/GuaranteeSection";
import FAQSection from "@/components/landing/FAQSection";
import FooterSection from "@/components/landing/FooterSection";
import StickyCTA from "@/components/landing/StickyCTA";

const Index = () => (
  <div className="min-h-screen bg-background font-body">
    <HeroSection />
    <ProblemSection />
    <PainPointsSection />
    <TruthSection />
    <AuthorSection />
    <ScienceSection />
    <ProtocolSection />
    <BonusSection />
    <PricingSection />
    <AboutSection />
    <GuaranteeSection />
    <FAQSection />
    <FooterSection />
    <StickyCTA />
  </div>
);

export default Index;

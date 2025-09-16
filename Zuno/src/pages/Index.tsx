import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AIEmotionsSection from "@/components/AIEmotionsSection";
import ImageGallery from "@/components/ImageGallery";
import FeaturesSection from "@/components/FeaturesSection";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import PaymentSection from "@/components/PaymentSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AIEmotionsSection />
        <ImageGallery />
        <FeaturesSection />
        <StatsSection />
        <CTASection />
        <PaymentSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
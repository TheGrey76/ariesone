
import HeroSection from "@/components/sections/HeroSection";
import BrokenLandscapeSection from "@/components/sections/BrokenLandscapeSection";
import VisionSection from "@/components/sections/VisionSection";
import ProductMenu2026Section from "@/components/sections/ProductMenu2026Section";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import BrochureDownload from "@/components/BrochureDownload";


const Index = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-48 md:pt-40 lg:pt-44">
      <HeroSection onExploreClick={scrollToServices} />
      <BrokenLandscapeSection />
      <VisionSection />
      <ProductMenu2026Section />
      <ServicesSection />
      <WhyUsSection />
      <section id="brochure" className="py-16 bg-card">
        <BrochureDownload />
      </section>
      
    </div>
  );
};

export default Index;

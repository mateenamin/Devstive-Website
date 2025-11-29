import Footer from "@/components/user/common/footer.component";

import BenefitSection from "@/components/user/service/BenefitsSection";
import ServiceCTA from "@/components/user/service/ServicesCTASection";
import ServicesGridSection from "@/components/user/service/ServicesGridSection";
import ServicesHeroSection from "@/components/user/service/ServicesHeroSection";
import WorkProcessSection from "@/components/user/service/WorkProcessSection";

const ServicePage = () => {
  return (
    <main className="h-screen overflow-y-auto  scroll-smooth scrollbar-hide">
      <ServicesHeroSection />
      <ServicesGridSection />
      <WorkProcessSection />
      <BenefitSection />
      <ServiceCTA />
      <Footer />
    </main>
  );
};

export default ServicePage;

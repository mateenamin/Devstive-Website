import AboutHeroSection from "@/components/user/about/AboutHeroSection";
import AboutTechSection from "@/components/user/about/AboutTechSection";
import MissionVisionSection from "@/components/user/about/MissionVisionSection";
import TimelineSection from "@/components/user/about/TimelineSection";
import WhyChooseUsSection from "@/components/user/about/WhyChooseUsSection";
import Footer from "@/components/user/common/footer.component";

const AboutPage = () => {
  return (
    <main className="h-screen overflow-y-auto scroll-smooth scrollbar-hide">
      <AboutHeroSection />
      <MissionVisionSection />
      <TimelineSection />
      <WhyChooseUsSection />
      <AboutTechSection />
      <Footer />
    </main>
  );
};

export default AboutPage;

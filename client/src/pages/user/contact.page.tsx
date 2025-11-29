import Footer from "@/components/user/common/footer.component";
import ContactFormSection from "@/components/user/contact/ContactFormSection";
import ContactHeroSection from "@/components/user/contact/ContactHeroSection";
import ContactInfoBar from "@/components/user/contact/ContactInfoSection";
import MapSection from "@/components/user/contact/LocationMapSection";

const ContactPage = () => {
  return (
    <main className=" h-screen overflow-y-auto  scroll-smooth scrollbar-hide">
     <ContactHeroSection />
      <MapSection />
      <ContactInfoBar />
      <ContactFormSection />
      <Footer />
    </main>
  );
};

export default ContactPage;


import dotback from "/User/Home/dotback.png";
import darkLogo from "/Common/DarkLogo.svg"
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";


const About_Section = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <section className="w-full flex flex-col lg:flex-row items-center justify-center  relative">
      {/* Left Section - Background Design */}
      <div className="absolute left-0 top-0 w-full lg:w-[26.5%] h-full bg-bluelight hidden lg:block"
      >
        
        <img
          src={dotback}
          className="w-full h-full object-cover opacity-20"
          alt="Background Dots"
        />
      </div>

      {/* Content Container */}
      <div 
      data-aos="fade-up"
      className="relative z-10 flex flex-col lg:flex-row items-center isolate_container justify-between w-full gap-12">
        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="bg-white rounded-xl p-12 shadow-lg w-full max-w-md">
            <img
              src={darkLogo}
              alt="Digital Stationz Logo"
              className="w-full object-contain"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
          <h2 className="heading font-semibold text-primary">About Us</h2>
          <p className="content text-justify">
          Digital Stationz is a leading software house operating under the umbrella of Ali Enterprise and proudly serving as a subsidiary of EasyCleanup, a Netherlands-based service provider. We are a full-service digital agency driven by a passion for transforming ideas into impactful digital experiences. Specializing in design, development, and marketing, we deliver tailored solutions that engage users, elevate brands, and drive measurable business success in an ever-evolving digital landscape.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About_Section;

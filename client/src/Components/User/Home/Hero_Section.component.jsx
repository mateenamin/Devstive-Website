import PageVideo from "/Common/Videos/Hero_bg.mp4";
import { NavLink } from "react-router-dom";
import { CircleArrowRight } from "lucide-react";

const Hero_Section = () => {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center md:justify-start overflow-hidden bg-[#020E2E]">
      {/* Background Video Wrapper */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          src={PageVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Dark Overlay to improve text visibility */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content on Top */}
      <div className="relative z-10 flex flex-col text-white space-y-6 md:space-y-8 lg:space-y-12 paddingleft max-w-5xl">
        <h1 className="title leading-tight">
          <span className="text-primary">Be the</span> market Leader in your industry
        </h1>
        <h2 className="content max-w-lg">
          Stay ahead of the competition with cutting-edge technology and
          innovative solutions to lead your industry!
        </h2>

        <div className="flex flex-col items-center sm:flex-row gap-4 sm:gap-6">
          <NavLink to="/services">
          <button className="bg-primary hover:bg-transparent hover:border hover:border-white flex content button px-8 items-center justify-center  rounded-full gap-15">
              What We Do <CircleArrowRight  color='#fc894f' fill="#ffffff" strokeWidth={0.75} className="scale-150"  />
            </button>
          </NavLink>
          <NavLink to="/projects">
           
            <button className="content flex button  px-8 hover:scale-110 rounded-full items-center justify-center  gap-15 ">
              View Works <CircleArrowRight className="scale-150" color="#000000ff" strokeWidth={0.75} fill="#ffffff" />
            </button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default Hero_Section;

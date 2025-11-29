import { NavLink } from "react-router-dom";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

const Breadcrumb = ({ homeLink, homeText, pageText }) => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
    return (
      <div className="w-full mt-40 text-gray-500 content flex gap-2 items-center">
        <span className="w-[40%] md:w-[45%] border-t-[1px] border-gray-500" />
        <NavLink to={homeLink} className="hover:text-primary">
          {homeText}
        </NavLink>
        <span>/</span>
        <span className="text-black font-semibold capitalize" data-aos="fade-right">{pageText}</span>
      </div>
    );
  };
  
  export default Breadcrumb;
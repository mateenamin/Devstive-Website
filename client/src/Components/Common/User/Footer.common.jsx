import { NavLink } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";
import DarkLogo from "/Common/WhiteLogo.svg";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useRef } from "react";
import Add_Subscriber_Api from "../../../Api/User/NewsLetter/newsLetter.Api";
import { toast } from "react-toastify";


const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const emailRef = useRef("");

  const subscribeToNewsLetter = async () => {
    try {
      if (!emailRef.current.value) return;
  
      let request = await Add_Subscriber_Api(emailRef.current.value);

      if(!request.success) {
        throw new Error(request.message)
      }

      emailRef.current.value = "";

      toast.success(request.message)  
    
    } catch (error) {
      console.log(error);
      toast.error(error.message)  
    }
  };
  

  return (
    <footer className="relative bg-darkbg text-white">
      <div className="flex flex-col child_container space-y-12">
        <div className="flex flex-col lg:flex-row justify-evenly items-center content">
          {/* Left Section: Company Info */}
          <div className="space-y-6 font-semibold w-full lg:w-1/3 min-w-[250px] mb-8 lg:mb-0">
            <img src={DarkLogo} alt="Digital Stationz" className="w-72 mx-auto lg:mx-0" />
            <p className="text-center lg:text-left">30-D, PHASE-8, DHA, LAHORE CANTT</p>
            <p className="text-center lg:text-left">+92-42-35331190</p>
            <p className="text-center lg:text-left">MAP DIRECTIONS</p>
          </div>

          {/* Middle Section: Navigation */}
          <div className="flex flex-col items-center justify-start w-full lg:w-1/3 min-w-[250px] border-y-1 border-x-0 lg:border-y-0 lg:border-x-1 border-gray-400 py-8 lg:py-0 mb-8 lg:mb-0">
            <div className="flex flex-col justify-between h-full gap-6 text-center w-full">
              <h3 className="content font-semibold text-orangetext">
                PAGES
              </h3>
              <ul className="flex flex-col space-y-3 justify-between h-full text-center">
                <li>
                  <NavLink
                    to="/"
                    className="hover:text-orangetext hover:pl-2"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/about"
                    className="hover:text-orangetext hover:pl-2"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services"
                    className="hover:text-orangetext hover:pl-2"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    Services
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    to="/products"
                    className="hover:text-orangetext hover:pl-2"
                  >
                    Products
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    to="/contact"
                    className="hover:text-orangetext hover:pl-2"
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section: Newsletter */}
          <div className="w-full lg:w-1/3 min-w-[250px] content space-y-6 text-center lg:text-left paddingLeft">
            <h3 className="font-semibold text-orangetext">
              WANT OUR BEST MARKETING TIPS?
            </h3>
            <p className="mt-2 font-semibold">
              We send out our best strategies in a juicy weekly newsletter only.
            </p>
            <div className="mt-4 flex justify-center lg:justify-start">
              <input
                type="email"
                ref={emailRef}
                placeholder="Your E-mail"
                className="w-2/3 px-4 py-2 rounded-l-sm text-black bg-white focus:outline-0"
              />
              <button
                onClick={() => {
                  subscribeToNewsLetter();
                }}
                className="bg-primary text-white hover:cursor-pointer border-white border-2 px-4 py-2 rounded-r-sm"
              >
                <FaPaperPlane scale="120" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-between text-bluetext content pb-6 text-center">
          <p className="mb-2 lg:mb-0">
            ©2019 digitalstationz / All rights reserved /
            <NavLink
              to="/privacy"
              className="underline hover:text-primary ml-1"
            >
              Privacy
            </NavLink>
          </p>
          {/* Bottom Right Text */}
          <div>Powered by Digital Stationz</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from "react";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

// icons
import { FaArrowDown, FaArrowRight, FaPlus } from "react-icons/fa";
import { CircleArrowRight } from "lucide-react";

const About_Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const services = [
    "Front-end Development",
    "Back-end Development",
    "Content Management System (CMS) Integration",
    "E-commerce Features",
    "Responsive Design",
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <section>
        <div className=" bg-white text-black">
          <div
            className="isolate_container flex flex-col md:flex-row justify-between space-x-10"
            data-aos="fade-up"
          >
            {/* Left Section */}
            <div className="md:w-2/5 space-y-8">
              <div className="flex items-center space-x-0.5 text-bluetext">
                <Link to={"/services"} className="minicontent font-semibold text-darkbg">
                  About Services
                </Link>
                {/* <FaArrowDown className="text-darkbg" /> */}
                <div className="cursor-pointer">
                  <CircleArrowRight
                    color="#fc894f"
                    fill="#ffffff"
                    strokeWidth={0.75}
                    className="scale-3d  group-hover:scale-[2] hover:fill-[#fc894f] hover:stroke-[#ffffff] rotate-90"
                  />
                </div>
              </div>
              <div>
                <h2 className="">
                  <span className="subheading3 font-semibold">Your</span>{" "}
                  <span className="subheading3 font-thin">Approach</span>
                </h2>
                <h2>
                  <span className="subheading3 font-semibold">and</span>{" "}
                  <span className="subheading3 font-thin">Work Specifics</span>
                </h2>
              </div>
              <p className="content text-darkbg">
                Web development involves a range of tasks, including designing
                the user interface, developing the back-end functionality, and
                ensuring that the website or web app is responsive and
                user-friendly. Web development encompasses both the visual
                aspects of a website and its underlying technical
                infrastructure.
              </p>
              <button className="flex items-center space-x-2 text-darkbg font-semibold minicontent">
                <Link to={"/projects"}>View Works</Link>
                <div className="cursor-pointer">
                  <CircleArrowRight
                    color="#fc894f"
                    fill="#ffffff"
                    strokeWidth={0.75}
                    className="scale-3d  group-hover:scale-[2] hover:fill-[#fc894f] hover:stroke-[#ffffff]"
                  />
                </div>
              </button>
            </div>

            {/* Right Section */}
            <div className="md:w-1/2 space-y-12">
              {services.map((service, index) => (
                <div key={index} className="border-b-2 border-gray-300 pb-5">
                  <button
                    className="flex justify-between items-center w-full text-bluedark minicontent font-medium"
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                  >
                    {service}

                    <div className="cursor-pointer">
                      <FaPlus
                        fill="#fc894f"
                        strokeWidth={0.75}
                        className={`scale-3d  group-hover:scale-[2] hover:fill-[#fc894f] hover:stroke-[#ffffff] ${openIndex === index ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>
                  <div className={`transition-all duration-1000 ease-in-out ${openIndex === index ? 'max-h-screen opacity-100 ' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    {openIndex === index && (
                      <p className="content text-bluetext mt-2">
                        This section provides details about {service} and how it
                        contributes to your project.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About_Services;

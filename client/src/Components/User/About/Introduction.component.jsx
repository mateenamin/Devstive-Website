import { NavLink } from "react-router-dom";
import OfficeImage from "/User/About/digitalstationz.jpg"; // Update with the correct image path
import Breadcrumb from "../Common/Bread_Crumb";


const Introduction = () => {


  return (
    <>
      <section>
        <Breadcrumb homeLink="/" homeText="Home" pageText="About" />
        <div className="w-full child_bars  flex flex-col items-center ">
          {/* Breadcrumb Navigation */}

          {/* Main Section */}
          <div className="w-full  flex flex-col lg:flex-row items-center mt-6 gap-4">
            {/* Text Section */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="heading  text-black">
                <span className="text-primary font-semibold">Welcome To</span>{" "}
                Digital Stationz
              </h1> 
              <p className="text-gray-700 content mt-6 leading-relaxed text-justify">
              Digital Stationz is a leading software house operating under the umbrella of Ali Enterprise, and proudly a subsidiary of EasyCleanup, a renowned service provider based in the Netherlands.
              </p>

              <p className="text-gray-700 content leading-relaxed text-justify">
               We specialize in delivering innovative, high-quality software solutions that are tailored to meet the evolving needs of businesses across various industries. As a full-service digital agency, we are dedicated to transforming ideas into powerful digital experiences that drive measurable results.
              </p>
              <p className="text-gray-700 content leading-relaxed text-justify">
              Our team of expert designers, developers, and digital strategists works collaboratively to craft user-centric solutions—from custom software development and mobile applications to website design and comprehensive digital marketing strategies. Whether you're a growing startup or an established enterprise, Digital Stationz is your trusted partner in achieving digital excellence.
              </p>
            </div>

            {/* Image Section */}
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={OfficeImage}
                alt="Office"
                className="w-full max-w-lg rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Introduction;

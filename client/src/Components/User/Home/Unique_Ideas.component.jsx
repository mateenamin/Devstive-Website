
import team from "/User/About/digitalstationz.jpg";
import Services_Card from "./Servicesection/Service_Card.component";
import Arrow_Btn from "../Common/Arrow_Btn.component";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";



const Unique_Ideas = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="flex flex-col  w-full paddingtop  ">
      <div className="flex flex-col bg-bluedark  w-full">
        {/* Top Section */}
        <div
        data-aos="fade-up"
        className="flex flex-col-reverse md:flex-row w-full items-center justify-end gap-6 md:gap-4 paddingtop">
          <p className="minicontent sm:max-w-[80%] md:max-w-[50%] lg:max-w-[25%] text-center md:text-right text-gray-500">
            Looking to make your marks? We’ll help you turn your project into a
            success story.
          </p>
          <div className="w-[40%] md:w-[20%] border-t-2 border-gray-500"></div>
        </div>

        {/* Heading Section */}
        <div className="w-full flex flex-col justify-center items-center text-center  child_container text-white gap-6 md:gap-16 mb-10">
          <div>
            <h2 className="flex flex-col md:flex-row justify-center items-center text-center  title space-x-4 ">
              <img src={team} className="object-fit w-56 h-12 md:h-14  lg:h-18 rounded-full"
              data-aos="fade-up"
              />{" "}
              <span className="font-bold">Unique</span>
              <p>Ideas</p>
            </h2>
            <h2 className="flex flex-col md:flex-row justify-center  items-center text-center title space-x-4 ">
             
              <span className="text-primary font-bold">For Your </span>
              <p>Business.</p>
             
                <Arrow_Btn  />
            </h2>
          </div>

          {/* Button Section */}

          <Services_Card />
        </div>
      </div>
    </section>
  );
};

export default Unique_Ideas;

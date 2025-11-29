import React from "react";

// common components
import Breadcrumb from "../Common/Bread_Crumb";

const Introduction = () => {
  return (
    <>
        <section>
                <Breadcrumb homeLink="/" homeText="Home" pageText="Services" />

                <div className="space-y-8 md:space-y-16 child_bars">
                    <h2 className="heading font-thin text-bluedark">
                        <span className="text-orange-500 font-bold">Our</span> Services
                    </h2>
                    <p className="content text-graytext w-full md:w-[80%] ">
                    At Digital Stationz, we are passionate about turning ideas into digital experiences that resonate with users and drive business success. We are a full-service digital agency specializing in design, development, and marketing solutions that help brands reach their full potential in the digital world.
                    </p>
                </div>
        </section>
    </>
  );
};

export default Introduction;

import React from "react";
import Breadcrumb from "../Common/Bread_Crumb";

const Introduction = () => {
  return (
    <>
      <section>
        <Breadcrumb homeLink="/" homeText="Home" pageText="Projects" />

        <div className="space-y-8 md:space-y-16 child_bars">
          <h2 className="heading font-thin text-bluedark">
            <span className="text-orange-500 font-bold">Our</span> Projects
          </h2>
          <p className="content text-graytext w-full md:w-[80%]">
            Our Project page showcases the innovative solutions we’ve built,
            highlighting our expertise in software development. From web
            applications to enterprise solutions, we deliver high-quality,
            scalable, and efficient products tailored to our clients' needs.
          </p>
        </div>
      </section>
    </>
  );
};

export default Introduction;

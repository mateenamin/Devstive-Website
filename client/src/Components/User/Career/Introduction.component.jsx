import React from "react";

// reusable component
import Button from "../Common/Button.component";
import Breadcrumb from "../Common/Bread_Crumb";

const Introduction = () => {
  return (
    <>
      <section className="space-y-4">
        {/* Breadcrumb Navigation */}

        <Breadcrumb homeLink="/" homeText="Home" pageText="Career" />

        {/* Header Section */}
        <div className=" space-y-4 isolate_bars">
          <h2 className="heading font-thin text-bluedark">
            <span className="text-orange-500 font-bold">We Support</span>{" "}
            Inclusivity
          </h2>
          <p className="content text-bluedark max-w-2xl">
            Programmers Force focuses on inclusivity and diversity. We empower
            our employees with a wide range of perks and benefits.
          </p>
        </div>
        <Button text="Explore" />
        
      </section>
    </>
  );
};

export default Introduction;

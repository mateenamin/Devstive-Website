import React from "react";
import Breadcrumb from "../Common/Bread_Crumb";
import { FaRegArrowAltCircleDown } from "react-icons/fa";

const Introduction = ({ scrollToForm }) => {
  return (
    <section>
      <Breadcrumb homeLink="/" homeText="Home" pageText="Contact" />
      <div className="text-center  flex flex-col items-center justify-center child_container space-y-12 pb-12">
        <h2 className="heading font-semibold text-bluedark">Get in touch!</h2>
        <button className="buttontext text-bluedark flex items-center justify-center space-x-2 text-center">
          <span className="text-bluedark flex gap-2 items-center" onClick={scrollToForm}>
            Send message{" "}
            <FaRegArrowAltCircleDown
              className="bg-primary rounded-full text-white border-none h-6 w-6 cursor-pointer hover:scale-90"
              onClick={scrollToForm}
            />
          </span>
        </button>
      </div>
    </section>
  );
};

export default Introduction;

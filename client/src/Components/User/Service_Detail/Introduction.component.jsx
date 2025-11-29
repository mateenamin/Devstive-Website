import React from "react";
import Breadcrumb from "../Common/Bread_Crumb";

const Introduction = ({ service }) => {
  // Ensure service.name exists
  const nameParts = service?.name?.split(" ") || [];

  return (
    <>
      <section>
        <Breadcrumb homeLink="/" homeText="Home" pageText="Services" />

        <div className="space-y-16 child_bars">
          <h2 className="heading font-thin text-bluedark">
            {nameParts.length > 1 ? (
              <>
                <span className="text-orange-500 font-bold">{nameParts[0]}</span>{" "}
                {nameParts.slice(1).join(" ")}
              </>
            ) : (
              <span className="text-orange-500 font-bold">{service.name}</span>
            )}
          </h2>
          <p className="content text-graytext ">{service.description}</p>
        </div>
      </section>
    </>
  );
};

export default Introduction;

import { useState, useEffect } from "react";
import Card from "../../Common/User/Card.common";

// Api
import { Get_Services_Api_By_Category_Id } from "../../../Api/User/Services_Api/Services.api";

import { useParams } from "react-router-dom";

const Sub_Service_Section = () => {
  const { id } = useParams();

  console.log(id);

  const [services, setServices] = useState([]);

  const cardData = [
    {
      id: 1,
      className: "first-box",
      arrow: "text-[#9163FF]",
      borderColor: "border-[#9163FF]",
      circlebg: "bg-red-700",
    },
    {
      id: 2,
      className: "second-box",
      arrow: "text-[#FC8945]",
      borderColor: "border-[#FC8945]",
      circlebg: "bg-blue-500",
    },
    {
      id: 3,
      className: "third-box",
      arrow: "text-[#41E985]",
      borderColor: "border-[#41E985]",
      circlebg: "bg-blue-200",
    },
    {
      id: 4,
      className: "fourth-box",
      arrow: "text-[#1EAE98]",
      borderColor: "border-[#1EAE98]",
      circlebg: "bg-blue-200",
    },
    {
      id: 5,
      className: "fifth-box",
      arrow: "text-[#FF61D2]",
      borderColor: "border-[#FF61D2]",
      circlebg: "bg-blue-200",
    },
    {
      id: 6,
      className: "sixth-box",
      arrow: "text-[#764BA2]",
      borderColor: "border-[#764BA2]",
      circlebg: "bg-blue-200",
    },
    {
      id: 7,
      className: "seventh-box",
      arrow: "text-[#FF7955]",
      borderColor: "border-[#FF7955]",
      circlebg: "bg-blue-200",
    },
    {
      id: 8,
      className: "eigth-box",
      arrow: "text-[#FF7955]",
      borderColor: "border-[#FF7955]",
      circlebg: "bg-green-200",
    },
  ];

  //  Get Services

  useEffect(() => {
    const Get_Service_By_Category = async () => {
      const service = await Get_Services_Api_By_Category_Id(id);
      console.log("Service Api result", service);
      setServices(service.services || []);
    };

    Get_Service_By_Category();
  }, [id]);

  // Merging Categories to get the styling

  const mergedServices = services.map((category, index) => ({
    ...category, // Include original category data
    ...cardData[index % cardData.length], // Merge styles, cycling through cardData if needed
  }));

  return (
    <>
      <section className="full_container space-y-10 ">
        <h3 className="subheading2 text-center">What We Do</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 space-y-2 isolate_bars transition-transform duration-300 ease-in-out">
          {mergedServices.map((card, index) => (
            <Card  key={index} card={card} isSingleService={true} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Sub_Service_Section;

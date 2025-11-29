import { useEffect, useState } from "react";
import "aos/dist/aos.css";
import AOS from "aos";

//Api

import { Get_Category_Api } from "../../../Api/User/Category/Category.Api";

// Card

import Card from "../../Common/User/Card.common";

const cardData = [
  {
    id: 1,
    className: "first-box",
    arrow: "text-[#9163FF]",
    borderColor: "hover:border-[#9163FF]",
    circlebg: "bg-red-700",
  },
  {
    id: 2,
    className: "second-box",
    arrow: "text-[#FC8945]",
    borderColor: "hover:border-[#FC8945]",
    circlebg: "bg-blue-500",
  },
  {
    id: 3,
    className: "third-box",
    arrow: "text-[#41E985]",
    borderColor: "hover:border-[#41E985]",
    circlebg: "bg-blue-200",
  },
  {
    id: 4,
    className: "fourth-box",
    arrow: "text-[#1EAE98]",
    borderColor: "hover:border-[#1EAE98]",
    circlebg: "bg-blue-200",
  },
  {
    id: 5,
    className: "fifth-box",
    arrow: "text-[#FF61D2]",
    borderColor: "hover:border-[#FF61D2]",
    circlebg: "bg-blue-200",
  },
  {
    id: 6,
    className: "sixth-box",
    arrow: "text-[#764BA2]",
    borderColor: "hover:border-[#764BA2]",
    circlebg: "bg-blue-200",
  },
  {
    id: 7,
    className: "seventh-box",
    arrow: "text-[#FF7955]",
    borderColor: "hover:border-[#FF7955]",
    circlebg: "bg-blue-200",
  },
  {
    id: 8,
    className: "eigth-box",
    arrow: "text-[#FF7955]",
    borderColor: "hover:border-[#FF7955]",
    circlebg: "bg-green-200",
  },
];

const Services_Section = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // Get Category

  useEffect(() => {
    const Get_Category = async () => {
      const Category = await Get_Category_Api();
      const { data } = Category;
      console.log("Category Api result", data);
      setCategories(data);
    };

    Get_Category();
  }, []);

  // Merging Categories to get the styling

  const mergedCategories = categories.map((category, index) => ({
    ...category, // Include original category data
    ...cardData[index % cardData.length], // Merge styles, cycling through cardData if needed
  }));

  return (
    <>
      <section className="full_container space-y-10 ">
        <h1 className="subheading font-semibold text-orangetext text-center">
          Our Services
        </h1>
        <h2 className="subheading3 text-center font-thin text-darkbg ">
          Enhancing Creativity, Step by Step
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 space-y-2 isolate_bars transition-transform duration-300 ease-in-out">
          {mergedCategories.map((card, index) => (
           <Card  key={index} card={card} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Services_Section;

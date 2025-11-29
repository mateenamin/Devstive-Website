import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

//Api 

import { Get_Career } from "../../../Api/User/Career/Career.Api";



const Jobs = () => {

  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);


  // Get All Career

  useEffect(() => {
    async function fetch_Career() {
      try {
        let data = await Get_Career();
        setCareers(Array.isArray(data?.data) ? data.data : []); 
      } catch (error) {
        console.error("Error fetching careers:", error);
        setCareers([]); 
      } finally {
        setLoading(false);
      }
    }

    fetch_Career();
  }, []);


  

  return (
    <>
      <section className="space-y-8 isolate_container">
        {/* Jobs Section */}
        <div className="text-center child_bars">
          <h3 className="subheading text-bluedark">
            Find the Role that Best Fits You
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
          {careers.map((career, index) => (
              <div
                key={index}
                className="bg-white 
              shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-md space-y-10 w-96 button px-4"
              >
                <h4 className="subheading3 text-bluedark">
                 {career.title}
                </h4>
                <p className="text-primary.black">{career.description}</p>
                <div className="flex space-x-3 justify-center">
                  <span className="px-8 py-1 border rounded-full">Lahore</span>
                  <span className="px-8 py-1 border rounded-full">Onsite</span>
                </div>
                <div className="flex justify-center items-center">
                  <Link to={career._id} className="bg-primary text-white px-7 py-2 mx-auto rounded-full hover:bg-transparent hover:border-primary hover:outline-1 hover:outline-primary hover:text-black">
                    APPLY NOW
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>
    </>
  );
};

export default Jobs;

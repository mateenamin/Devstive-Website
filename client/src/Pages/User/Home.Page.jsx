import React from "react";

//Exclusive Components
import Hero_Section from "../../Components/User/Home/Hero_Section.component";
import Company_Section from "../../Components/User/Home/Company_Section.component";
import Services_Section from "../../Components/User/Home/Services_Section.component";
import About_Section from "../../Components/User/Home/About_Section.component";
import Unique_Ideas from "../../Components/User/Home/Unique_Ideas.component";
import Project_Section from "../../Components/User/Home/Project_Section.Component";

//Common Components
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

const Home = () => {


  return (
    <div className="overflow-y-hidden">
    <Hero_Section/>
    <Company_Section/>
    <Services_Section/>
    <About_Section/>
    <Unique_Ideas/>
    <Project_Section/>
    <Contact_Section/>
    </div>
  );
};

export default Home;
// 
//       Developed by: Faizan Ahmad
//       Designation: Senior Developer
//       Email: faizana22333@gmail.com
//       © 2025 Digital Stationz. All rights reserved.
// 
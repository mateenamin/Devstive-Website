import React from "react";
import Navbar from "../../Components/Common/User/Navbar.common";
import { Outlet } from "react-router-dom";
import Footer from "../../Components/Common/User/Footer.common";
import Scroll_Top_Button from "../../Components/Common/User/Scroll_Top_Button.common";
import VerticalText from "../../Components/Common/User/Vertical_Text";
import outletback from "/Common/NuralBack.svg";
import ScrollToTop from "../../Components/Common/Scrolltotop.common";

const User_Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      {/* Background wrapper */}
      <div className="relative flex-1">
        {/* Background Image (Fixed) */}
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
          style={{ backgroundImage: `url(${outletback})` }}
        ></div>

        {/* Vertical Text */}
        <VerticalText/>

        {/* Scrollable Outlet */}
        <div className="relative z-10 flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
      <Footer />
      <Scroll_Top_Button />
    </div>
  );
};

export default User_Layout;
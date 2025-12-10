import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/user/common/navbar.component";
import AnimatedBackground from "@/components/user/common/AnimatedBackground";

const UserLayout: React.FC = () => {
  
  return (
    <div>
  {/* Background should stay behind */}
  <AnimatedBackground  />

  {/* Navbar + Content */}
  <Navbar />
  <Outlet />
</div>

  );
};

export default UserLayout;

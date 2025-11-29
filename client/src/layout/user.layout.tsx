import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/user/common/navbar.component";
import AnimatedBackground from "@/components/user/common/AnimatedBackground";

const UserLayout: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="relative w-full min-h-screen">
  {/* Background should stay behind */}
  <AnimatedBackground  />

  {/* Navbar + Content */}
  {!isHome && <Navbar />}
  <Outlet />
</div>

  );
};

export default UserLayout;

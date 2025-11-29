import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../Components/Common/Admin/Sidebar.common";
import { Menu, X } from "lucide-react";
import Navbar from "../../Components/Common/Admin/Navbar.common";

const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-bggray">
      {/* Mobile Sidebar Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-white shadow-md"
        aria-expanded={isSidebarOpen}
        aria-controls="sidebar"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-72">
        {/* Navbar */}
        <div className="h-16 fixed top-0 left-0 right-0 lg:left-72  z-30">
          <Navbar />
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto mt-16 scrollbar-hide">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Admin;

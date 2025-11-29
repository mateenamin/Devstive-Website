import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  FileText,
  BarChart3,
  LogOut,
  Logs,
  BookKey,
  PackageSearch,
} from "lucide-react";
import DarkLogoImage from "/Common/DarkLogo.svg";
import { logout } from "../../../Redux/reducers/Auth_Slice";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"; 
import { useEffect } from "react";
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get isAuthenticated from Redux store
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    // Check if user is not authenticated, then navigate to login page
    if (!isAuthenticated) {
      navigate("/admin/login");
    }
  }, [isAuthenticated, navigate]); 

  const navItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      path: "/admin",
    },

    {
      icon: <BarChart3 size={20} />,
      label: "Categories",
      path: "/admin/category",
    },
    {
      icon: <ShoppingCart size={20} />,
      label: "Services",
      path: "/admin/service",
    },
    {
      icon: <FileText size={20} />,
      label: "Projects",
      path: "/admin/projects",
    },
    {
      icon: <PackageSearch size={20} />,
      label: "Products",
      path: "/admin/products",
    },
    // { icon: <Briefcase size={20} />, label: "Career", path: "/admin/career" },
    { icon: <Users size={20} />, label: "Users", path: "/admin/users" },
    {
      icon: <BookKey size={20} />,
      label: "Permissions",
      path: "/admin/permission",
    },
    { icon: <Logs size={20} />, label: "Logs", path: "/admin/logs" },
  ];

  return (
    <div className="flex">
      <section className="fixed h-screen inset-y-0 left-0 z-30 flex w-72 flex-col bg-white shadow-lg ">
        {/* Logo */}
        <div className="p-4 border-b border-primary mt-3">
          <img src={DarkLogoImage}></img>
        </div>
        {/* Links */}
        <div className="flex-1 overflow-auto p-4 hide-scrollbar">
          <nav className="space-y-1">
            {navItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-gray-50 text-primary' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'}`
                }
                
              >
                <div className="flex items-center">
                  <span className="mr-3 h-5 w-5">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              </NavLink>
            ))}
          </nav>
        </div>
        {/* User Info */}
        <div className="border-t border-primary p-4">
          <div className="flex flex-col items-start p-4">
            {/* <div className="flex items-center w-full justify-between">
              <div>
                <p className="text-sm font-medium">Saad</p>
                <p className="text-xs text-gray-500">saad@example.com</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="/Common/s-logo.jpg"
                  alt="User"
                  className="h-full w-full object-cover"
                />
              </div>
            </div> */}
            {/* Logout button */}
            <button
              className=" text-lg text-primary hover:underline flex items-center gap-1 hover:cursor-pointer"
              onClick={() => {
                dispatch(logout());
                navigate("/admin/login");
              }}
            >
              <LogOut size={32} />
              Logout
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminSidebar;

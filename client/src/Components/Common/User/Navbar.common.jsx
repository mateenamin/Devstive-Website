// Libraries
import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

// Api
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api";

// Assets
import WhiteLogo from "/Common/WhiteLogo.svg";
import DarkLogo from "/Common/DarkLogo.svg";
import ToggleBars from "/Common/ToggleBars.svg";

// External Assets
import { X, Dot } from "lucide-react";

// Navigation Links
const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Products", path: "/products" },
  // { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

// Reusable Nav Item Component
const NavItem = ({ name, path, onClick, isServices }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e) => {
    if (isServices) {
      e.preventDefault(); // Prevent page navigation
      onClick(); // Custom behavior
    } else {
      onClick(); // Close nav for others
    }
  };

  return (
    <NavLink
      to={isServices ? "#" : path}
      className="hover:pl-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="flex items-center">
        <Dot
          className={`scale-200 text-primary ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
        <p
          className={`subheading ${isHovered ? "text-primary" : "text-white"}`}
        >
          {name}
        </p>
      </div>
    </NavLink>
  );
};

const Navbar = () => {
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);

  const [categories, setCategories] = useState([]);

  const servicesRef = useRef(null);

  const handleServicesClick = () => {
    setShowServices((prev) => !prev);
  };

  useEffect(() => {
    const Get_Category = async () => {
      const Category = await Get_Category_Api();
      const { data } = Category;
      console.log("Category Api result", data);
      setCategories(data);
    };

    Get_Category();
  }, []);

  // Check if the current route is "/"
  const isDashboard = location.pathname === "/";

  return (
    <header className="w-full absolute isolate_bars z-50">
      <div className="flex justify-between items-center">
        <NavLink to="/">
          <img
            src={isDashboard ? WhiteLogo : DarkLogo}
            className="h-16 md:h-24"
          />
        </NavLink>

        {/* Toggle Button */}
        <img
          src={ToggleBars}
          className={`h-8 w-8 md:h-10 md:w-10 cursor-pointer ${
            isDashboard ? "" : "filter grayscale brightness-0"
          }`}
          onClick={() => setNavOpen(!navOpen)}
          alt="Toggle Navbar"
        />
      </div>

      {/* Sidebar Menu */}
      {navOpen && (
        <div className="fixed inset-0 h-full w-full bg-black bg-opacity-90 isolate_bars flex flex-col">
          <div className="flex justify-end items-center w-full p-4">
            <X
              className="text-white cursor-pointer scale-200 hover:text-primary"
              onClick={() => {
                setNavOpen(false);
                setShowServices(false);
              }}
            />
          </div>

          <div className="flex justify-start">
            <div className="flex flex-col space-y-8 w-1/4 text-white">
              {navLinks.map((link) => (
                <NavItem
                  key={link.path}
                  name={link.name}
                  path={link.path}
                  isServices={link.name === "Services"}
                  onClick={
                    link.name === "Services"
                      ? handleServicesClick
                      : () => {
                          setShowServices(false);
                          setNavOpen(false);
                        }
                  }
                />
              ))}
            </div>

            {showServices && (
              <div className="w-full md:w-[65%]" ref={servicesRef}>
                <h1
                  className=" border-b border-gray-500 text-primary font-bold subheading text-center
                -mt-9 pb-5"
                >
                  Our Services
                </h1>
                <div className="hidden md:flex gap-x-52 text-white gap-10">
                  {/* First Column with 4 items */}
                  <div className="flex flex-col space-y-14 pt-20">
                    {categories.slice(0, 4).map((category, index) => (
                      <NavLink
                        onClick={() => setNavOpen(false)}
                        to={`services/sub-services/${category._id}`}
                        key={index}
                        className="subheading3"
                      >
                        <span className="flex items-center gap-x-4 text-gray-500 hover:text-primary">
                          <img className="w-6" src={category.icon}></img>
                          {category.name}
                        </span>
                      </NavLink>
                    ))}
                  </div>

                  {/* Second Column with 2 items */}
                  <div className="flex flex-col space-y-14 pt-20 ">
                    {categories.slice(4).map((category, index) => (
                      <NavLink
                        onClick={() => setNavOpen(false)}
                        to={`services/sub-services/${category._id}`}
                        key={index}
                        className="subheading3"
                      >
                        <span className="flex items-center gap-x-4 text-gray-500 hover:text-primary">
                          <img className="w-6" src={category.icon}></img>
                          {category.name}
                        </span>
                      </NavLink>
                    ))}
                  </div>
                </div>

                {/* Service section for mobile */}
                <div className="md:hidden flex flex-col gap-y-4 pt-2 ml-5">{categories.map((category, index)=>(
                  <NavLink
                  onClick={() => setNavOpen(false)}
                  to={`services/sub-services/${category._id}`}
                  key={index}
                  className="text-sm"
                >
                  <span className="flex items-center gap-x-4 text-gray-500 hover:text-primary">
                    <img className="w-6" src={category.icon}></img>
                    {category.name}
                  </span>
                </NavLink>

                ))}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

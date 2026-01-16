import { NavLink, useLocation,Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type NavLinkItem = {
  name: string;
  href: string;
};

const navLinks: NavLinkItem[] = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "PROJECTS", href: "/projects" },
  { name: "CONTACT", href: "/contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="absolute w-full z-8">

      <div className="container mx-auto isolate_bars flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
         <Link to="/">
            <img
              src={isHome ? "/Common/Logo_Light.svg" : "/Common/Logo_Dark.svg"}
              alt="Logo"
              className="h-8 cursor-pointer"
            />
          </Link>
        </motion.div>


        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  `${isHome
                    ? 'text-white/80 hover:text-white'
                    : 'text-black/80 hover:text-black'
                  } font-medium transition-colors relative group ${isActive ? (isHome ? 'text-white' : 'text-black') : ''
                  }`
                }
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#26A6D8] group-hover:w-full transition-all duration-300"></span>
              </NavLink>
            </motion.div>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block px-6 py-3 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-[#26A6D8]/30 transition-all transform hover:scale-105"
        >
          Book a Call
        </motion.button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-white"
        >
          {isMobileMenuOpen ? (
            <X className="w-8 h-8" />
          ) : (
            <Menu className="w-8 h-8" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-gradient-to-b from-gray-900/95 via-gray-800/90 to-gray-900/95 backdrop-blur-lg border-t border-white/10"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-3 rounded-lg text-lg transition-all relative ${isActive
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold"
                      : "text-gray-200 hover:text-white"
                    } hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`absolute left-0 top-0 h-full w-1 rounded-r-full transition-all ${isActive
                          ? "bg-gradient-to-b from-blue-400 to-purple-400 opacity-100"
                          : "opacity-0"
                          }`}
                      />
                      {link.name}
                    </>
                  )}
                </NavLink>
              ))}

              {/* Mobile CTA */}
              <button className="mt-4 px-6 py-3 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-[#26A6D8]/30 transition-all">
                Book a Call
              </button>

              {/* Footer */}
              <div className="mt-6 pt-6 text-xs text-gray-400 text-center border-t border-gray-700/50">
                © {new Date().getFullYear()} Soft Wicks
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
import { NavLink, useLocation } from "react-router-dom";
import { useRef } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

type NavLinkItem = {
  name: string;
  href: string;
};

const navLinks: NavLinkItem[] = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "PROJECTS", href: "/projects" },
  // { name: "TEAM", href: "/teams" },
  { name: "CONTACT", href: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const isHome = location.pathname === "/";
  const logoSrc = isHome ? "/common/Logo_Light.svg" : "/common/Logo_Dark.svg";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between isolate_bars bg-transparent backdrop-blur-md px-4 md:px-8 py-4">
      {/* Logo */}
      <img src={logoSrc} alt="Logo" className="h-8" />

      {/* Desktop Nav */}
      <div ref={containerRef} className="hidden lg:flex items-center space-x-2">
        {navLinks.map(({ name, href }) => (
          <NavLink
            key={name}
            to={href}
            ref={(el) => {
              linkRefs.current[href] = el;
            }}
            className={({ isActive }) =>
              `group relative z-10 py-2 px-6 text-sm font-light transition-all duration-300
               ${isActive
                ? isHome
                  ? "text-white font-semibold"
                  : "text-black font-semibold"
                : isHome
                  ? "text-white hover:text-white"
                  : "text-black hover:text-black"}`
            }
          >
            {name}
            <span
              className={`absolute left-0 bottom-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300 
                ${isHome ? "bg-white" : "bg-black"}
                ${location.pathname === href ? "scale-x-100" : "group-hover:scale-x-100"}`}
            />
          </NavLink>
        ))}
      </div>

      {/* Mobile Menu (shadcn Sheet) */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={`lg:hidden ${isHome ? "text-white" : "text-black"} hover:bg-white/10`}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="bg-gradient-to-b from-gray-900/95 via-gray-800/90 to-gray-900/95 
                     text-white backdrop-blur-lg border-r border-white/10"
        >
          <div className="flex flex-col space-y-4 mt-10 px-6">
            {navLinks.map(({ name, href }) => (
              <NavLink
                key={name}
                to={href}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg text-lg transition-all relative
    ${isActive
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold hover:text-white hover:bg-clip-border"
                    : "text-gray-200 hover:text-white"}
    hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20`
                }
              >
                {/* Active indicator bar */}
                <span
                  className={`absolute left-0 top-0 h-full w-1 rounded-r-full transition-all
      ${location.pathname === href
                      ? "bg-gradient-to-b from-blue-400 to-purple-400 opacity-100"
                      : "opacity-0"}`}
                />
                {name}
              </NavLink>

            ))}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-6 text-xs text-gray-400 text-center border-t border-gray-700/50">
            © {new Date().getFullYear()} Soft Wicks
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export default Navbar;

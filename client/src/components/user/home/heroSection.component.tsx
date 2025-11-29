import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { NavLink } from "react-router-dom"
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Home,
  Info,
  Briefcase,
  FolderOpen,
  Users,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

// You’ll keep PNG as fallback imports only (no need to import AVIF/WebP directly)
import bg1 from "@/assets/home/bg1.png"
import bg2 from "@/assets/home/bg2.png"
import bg3 from "@/assets/home/bg3.png"
import bg4 from "@/assets/home/bg4.png"

const navLinks = [
  { name: "HOME", href: "/", icon: Home },
  { name: "ABOUT", href: "/about", icon: Info },
  { name: "SERVICES", href: "/services", icon: Briefcase },
  { name: "PROJECTS", href: "/projects", icon: FolderOpen },
  { name: "TEAM", href: "/teams", icon: Users },
  { name: "CONTACT", href: "/contact", icon: Mail },
]

/* Instead of importing .avif or .webp directly,
   we’ll use a baseName for smart fallback rendering. */
const slides = [
  { baseName: "bg1", slogan: { prefix: "Empower Your ", highlight: "Digital Presence", suffix: " with Us" } },
  { baseName: "bg2", slogan: { prefix: "Unlock the Future with ", highlight: "Smart SaaS Solutions", suffix: "" } },
  { baseName: "bg3", slogan: { prefix: "Transform Ideas into ", highlight: "Powerful Apps", suffix: "" } },
  { baseName: "bg4", slogan: { prefix: "Design Beyond ", highlight: "Boundaries", suffix: "" } },
]

/* Reusable Smart Image Component */
const SmartImage = ({ baseName, alt }) => (
  <picture>
    <source srcSet={`/assets/home/${baseName}.avif`} type="image/avif" />
    <source srcSet={`/assets/home/${baseName}.webp`} type="image/webp" />
    <img
      src={`/assets/home/${baseName}.png`}
      alt={alt}
      loading="lazy"
      className="w-full h-full object-cover"
    />
  </picture>
)

const Navbar = () => (
  <div className="w-full relative flex items-center justify-between bg-transparent backdrop-blur-md z-50 isolate_bars">
    <img src="/common/Logo_Light.svg" alt="Logo" className="h-8" />
    <div className="hidden lg:flex items-center space-x-4">
      {navLinks.map(({ name, href }) => (
        <NavLink
          key={name}
          to={href}
          className="group relative py-2 px-4 text-sm font-light text-white transition-all hover:text-white"
        >
          {name}
          <span className="absolute left-0 bottom-0 h-0.5 w-full scale-x-0 group-hover:scale-x-100 transition-transform bg-white" />
        </NavLink>
      ))}
    </div>

    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/20 hover:text-white">
          <Menu className="w-12 h-12" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="bg-gradient-to-b from-gray-900/95 via-gray-800/90 to-gray-900/95 text-white backdrop-blur-lg border-r border-white/10"
      >
        <div className="flex flex-col space-y-4 mt-10 px-6">
          {navLinks.map(({ name, href, icon: Icon }) => (
            <NavLink
              key={name}
              to={href}
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-lg transition-all relative hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20"
            >
              <Icon className="w-6 h-6" />
              {name}
            </NavLink>
          ))}
        </div>
        <div className="mt-auto pt-6 text-xs text-gray-400 text-center border-t border-gray-700/50">
          © {new Date().getFullYear()} Soft Wicks
        </div>
      </SheetContent>
    </Sheet>
  </div>
)

const HeroSection = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 8000)
    return () => clearInterval(interval)
  }, [])

  const { baseName, slogan } = slides[current]

  return (
    <section className="relative w-full min-h-[650px] bg-black flex flex-col overflow-hidden">
      {/* Background with Zoom-Out Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            <SmartImage baseName={baseName} alt={slogan.highlight} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <Navbar />

      {/* Text Overlay */}
      <div className="relative z-10 flex-1 flex items-center isolate_bars">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="max-w-3xl space-y-6 text-white px-6"
          >
            <h1 className="title font-rosehot leading-tight drop-shadow-lg ">
              {slogan.prefix}
              <span className="bg-clip-text font-rosehot text-transparent bg-gradient-to-r from-blue-400 to-blue-300">
                {slogan.highlight}
              </span>
              {slogan.suffix}
            </h1>
            <p className="text-base md:text-lg text-gray-200">
              Elevate your website development expertise and supercharge your efficiency.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="hidden lg:block absolute top-1/2 left-2 z-20 transform -translate-y-1/2 text-white/60 hover:text-white p-3 rounded-full transition"
      >
        <ChevronLeft className="w-12 h-12" />
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="hidden lg:block absolute top-1/2 right-2 z-20 transform -translate-y-1/2 text-white/60 hover:text-white p-3 rounded-full transition"
      >
        <ChevronRight className="w-12 h-12" />
      </button>
    </section>
  )
}

export default HeroSection

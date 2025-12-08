import  { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  Rocket, Sparkles, Zap,  ChevronLeft, ChevronRight, Menu} from 'lucide-react';

// Hero Section with Dynamic Backgrounds
const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const slides = [
    { 
      gradient: "from-[#0a1628] via-[#1a2a4a] to-[#26A6D8]/20",
      slogan: { prefix: "Empower Your ", highlight: "Digital Presence", suffix: " with Us" },
      description: "Transform your vision into reality with cutting-edge web solutions"
    },
    { 
      gradient: "from-[#0f1419] via-[#1e3a52] to-[#1e8fc4]/20",
      slogan: { prefix: "Unlock the Future with ", highlight: "Smart SaaS Solutions", suffix: "" },
      description: "Scalable, cloud-native applications built for tomorrow"
    },
    { 
      gradient: "from-[#0d1821] via-[#1c3347] to-[#1a7fba]/20",
      slogan: { prefix: "Transform Ideas into ", highlight: "Powerful Apps", suffix: "" },
      description: "Flutter-powered mobile experiences that users love"
    },
    { 
      gradient: "from-[#0b1520] via-[#1a3654] to-[#26A6D8]/30",
      slogan: { prefix: "Design Beyond ", highlight: "Boundaries", suffix: "" },
      description: "Stunning UI/UX that captivates and converts"
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "HOME", href: "home" },
    { name: "ABOUT", href: "about" },
    { name: "SERVICES", href: "services" },
    { name: "PROJECTS", href: "projects" },
    { name: "CONTACT", href: "contact" },
  ];

  const { gradient, slogan, description } = slides[current];

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden">
      {/* Animated Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
         
          transition={{ duration: 1.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${gradient}`}
        >
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
          </div>
          
          {/* Floating Orbs */}
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-20 w-96 h-96 bg-[#26A6D8]/20 rounded-full blur-3xl"
          ></motion.div>
          <motion.div
            animate={{ 
              x: [0, -80, 0],
              y: [0, 80, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
          ></motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navbar */}
      <nav className="relative z-50 container mx-auto px-6 py-6 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <img src="/common/Logo_Light.svg" alt="Logo" className="h-8" />
        </motion.div>
        
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              transition={{ delay: idx * 0.1 }}
              className="text-white/80 hover:text-white font-medium transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#26A6D8] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block px-6 py-3 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-[#26A6D8]/30 transition-all"
        >
          Book a Call
        </motion.button>

        <button className="lg:hidden text-white">
          <Menu className="w-8 h-8" />
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 container mx-auto px-6 flex items-center">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full border border-[#26A6D8]/30"
              >
                <Sparkles className="w-4 h-4 text-[#26A6D8]" />
                <span className="text-sm font-semibold text-[#26A6D8]">INNOVATIVE SOLUTIONS</span>
              </motion.div>

              <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight text-white">
                {slogan.prefix}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#3db5e3] to-cyan-400">
                  {slogan.highlight}
                </span>
                {slogan.suffix}
              </h1>

              <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                {description}
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-[#26A6D8]/40 transition-all transform hover:scale-105">
                  Get Started
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                  View Projects
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Decorative Element */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="hidden xl:block absolute right-20 top-1/2 -translate-y-1/2"
        >
          <div className="relative w-96 h-96">
            <div className="absolute inset-0 border-2 border-[#26A6D8]/30 rounded-full"></div>
            <div className="absolute inset-8 border-2 border-[#26A6D8]/20 rounded-full"></div>
            <div className="absolute inset-16 border-2 border-[#26A6D8]/10 rounded-full"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] rounded-2xl shadow-2xl flex items-center justify-center">
                <Rocket className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[#26A6D8]/30 transition-all"
      >
        <ChevronLeft className="w-6 h-6 mx-auto" />
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[#26A6D8]/30 transition-all"
      >
        <ChevronRight className="w-6 h-6 mx-auto" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === current ? 'bg-[#26A6D8] w-8' : 'bg-white/30'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};
export default HeroSection;
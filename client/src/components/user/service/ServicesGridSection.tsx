import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MonitorSmartphone, 
  Smartphone, 
  BrainCog, 
  Palette, 
  Rocket, 
  CheckCircle, 
  ServerCog, 
  Settings2,
  Sparkles,
  ArrowRight,
  X,
} from 'lucide-react';

// Services Grid Section - Inspired by Hero/Services patterns
const ServicesGridSection = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Web App Development",
      icon: MonitorSmartphone,
      description: "Modern, scalable, and responsive web platforms built with React, Next.js, and cutting-edge stacks.",
      features: ["React & Next.js", "Responsive Design", "API Integration", "Performance Optimization", "SEO Ready"],
      gradient: "from-[#26A6D8] to-blue-500",
      glowColor: "shadow-[#26A6D8]/30"
    },
    {
      title: "Mobile App Development",
      icon: Smartphone,
      description: "Cross-platform mobile apps with Flutter & React Native — optimized for speed and performance.",
      features: ["Flutter & React Native", "iOS & Android", "Native Performance", "Push Notifications", "Offline Support"],
      gradient: "from-blue-500 to-indigo-500",
      glowColor: "shadow-blue-500/30"
    },
    {
      title: "AI & Automation",
      icon: BrainCog,
      description: "NLP, OpenAI integration, automation pipelines, and machine learning tailored to your product vision.",
      features: ["OpenAI Integration", "NLP Solutions", "Automation Pipelines", "Machine Learning", "Data Analytics"],
      gradient: "from-purple-500 to-pink-500",
      glowColor: "shadow-purple-500/30"
    },
    {
      title: "UI/UX Design",
      icon: Palette,
      description: "Human-centered interfaces designed in Figma, Framer, and Adobe — focused on usability and aesthetics.",
      features: ["User Research", "Wireframing", "Figma Design", "Prototyping", "Design Systems"],
      gradient: "from-pink-500 to-rose-500",
      glowColor: "shadow-pink-500/30"
    },
    {
      title: "SEO & Digital Marketing",
      icon: Rocket,
      description: "SEO strategies, content, analytics, and paid campaigns to boost discoverability and growth.",
      features: ["SEO Optimization", "Content Strategy", "Social Media", "PPC Campaigns", "Analytics"],
      gradient: "from-yellow-500 to-orange-500",
      glowColor: "shadow-yellow-500/30"
    },
    {
      title: "Quality Assurance & DevOps",
      icon: CheckCircle,
      description: "End-to-end testing, automation, CI/CD pipelines and infrastructure reliability with tools like Selenium & Docker.",
      features: ["Automated Testing", "Manual QA", "CI/CD Pipelines", "Docker & Kubernetes", "Performance Testing"],
      gradient: "from-green-500 to-emerald-500",
      glowColor: "shadow-green-500/30"
    },
    {
      title: "SaaS Platform Development",
      icon: ServerCog,
      description: "Multi-tenant SaaS solutions with subscription models, Stripe, user auth, and admin control panels.",
      features: ["Multi-Tenant Architecture", "Subscription Billing", "User Authentication", "Admin Dashboards", "API Gateway"],
      gradient: "from-cyan-500 to-blue-500",
      glowColor: "shadow-cyan-500/30"
    },
    {
      title: "Custom Software",
      icon: Settings2,
      description: "Tailored business solutions including CRMs, ERPs, HRMS, and integration with third-party APIs or systems.",
      features: ["Custom CRM/ERP", "Business Logic", "Third-party Integration", "Database Design", "Scalable Architecture"],
      gradient: "from-slate-600 to-slate-800",
      glowColor: "shadow-slate-600/30"
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-[#0d1829] to-slate-900 overflow-hidden py-20">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Animated Orbs */}
      <motion.div
        animate={{ 
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-96 h-96 bg-[#26A6D8]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          x: [0, -80, 0],
          y: [0, 80, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full border border-[#26A6D8]/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">OUR SERVICES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#3db5e3] to-cyan-400">
              Transformative Solutions
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            We deliver comprehensive digital solutions across the full spectrum of software development, design, and marketing
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onClick={() => setSelectedService(service)}
              className="group relative cursor-pointer"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-3xl`}></div>
              
              <div className="relative h-full p-7 bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 hover:border-[#26A6D8]/50 transition-all duration-500 group-hover:transform group-hover:-translate-y-2 group-hover:shadow-2xl">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#26A6D8] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {service.description.substring(0, 80)}...
                </p>

                {/* Learn More */}
                <div className="flex items-center text-[#26A6D8] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-10 max-w-3xl w-full relative border border-[#26A6D8]/30 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-700/50 hover:bg-[#26A6D8]/20 border border-[#26A6D8]/30 hover:border-[#26A6D8] flex items-center justify-center transition-all group"
                >
                  <X className="w-6 h-6 text-slate-400 group-hover:text-[#26A6D8]" />
                </button>
                
                <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${selectedService.gradient} flex items-center justify-center mb-6 shadow-xl`}>
                  <selectedService.icon className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-4xl font-bold text-white mb-4">{selectedService.title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">{selectedService.description}</p>
                
                <div className="space-y-3">
                  <h4 className="text-[#26A6D8] font-bold text-lg mb-4">Key Features</h4>
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-[#26A6D8] flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className="mt-8 w-full py-4 px-6 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#26A6D8]/30 transition-all"
                  onClick={() => setSelectedService(null)}
                >
                  Get Started
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ServicesGridSection;
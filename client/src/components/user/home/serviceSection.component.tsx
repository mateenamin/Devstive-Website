import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Code, Smartphone, Grid3x3, ArrowRight, X, Globe, Cpu, TestTube, PenTool, TrendingUp, Lightbulb } from 'lucide-react';
import {Link} from "react-router-dom"
interface Service {
  name: string;
  icon: React.ElementType;
  description: string;
  features: string[];
  color: string;
}

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    { 
      name: "Web Development", 
      icon: Globe, 
      description: "High-performance, scalable applications built with modern frameworks like React, Next.js, and Laravel",
      features: ["Frontend Development", "Backend Development", "CMS Integration", "E-commerce Features", "Responsive Design"],
      color: "from-[#26A6D8] to-[#1e8fc4]" 
    },
    { 
      name: "Custom Software", 
      icon: Code, 
      description: "Tailored solutions aligned to your unique business requirements with complete documentation",
      features: ["BRD & SRS Documentation", "Scalable Architecture", "API Development", "Database Design", "Cloud Integration"],
      color: "from-[#1e8fc4] to-[#1a7fba]" 
    },
    { 
      name: "Mobile Apps", 
      icon: Smartphone, 
      description: "Flutter-powered iOS and Android apps from a single codebase, cutting development time and costs",
      features: ["Cross-Platform Development", "Native Performance", "Push Notifications", "Offline Support", "App Store Deployment"],
      color: "from-[#1a7fba] to-cyan-600" 
    },
    { 
      name: "AI & Automation", 
      icon: Cpu, 
      description: "Intelligent systems with NLP, OpenAI integration, automation pipelines, and machine learning",
      features: ["OpenAI Integration", "Machine Learning", "Process Automation", "Data Analytics", "Predictive Models"],
      color: "from-cyan-500 to-[#26A6D8]" 
    },
    { 
      name: "Quality Assurance", 
      icon: TestTube, 
      description: "Expert testing and automation to streamline processes, reduce manual effort, and speed up time-to-market",
      features: ["Automated Testing", "Manual Testing", "Performance Testing", "Security Testing", "CI/CD Integration"],
      color: "from-[#26A6D8] to-blue-500" 
    },
    { 
      name: "UI/UX Design", 
      icon: PenTool, 
      description: "Intuitive, user-centric designs that simplify complex processes and enhance usability",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Usability Testing"],
      color: "from-blue-500 to-[#1e8fc4]" 
    },
    { 
      name: "Digital Marketing", 
      icon: TrendingUp, 
      description: "Strategic campaigns designed to boost visibility, drive targeted traffic, and increase conversions",
      features: ["SEO Optimization", "Social Media Marketing", "Content Marketing", "PPC Campaigns", "Analytics & Reporting"],
      color: "from-[#1e8fc4] to-[#26A6D8]" 
    },
    { 
      name: "Consultancy", 
      icon: Lightbulb, 
      description: "Strategic guidance from typical IT to advanced DevOps architecture and project management",
      features: ["IT Strategy", "DevOps Architecture", "Cloud Migration", "Technical Audits", "Project Management"],
      color: "from-[#1a7fba] to-cyan-500" 
    },
  ];

  return (
    <div className="relative bg-gradient-to-b from-slate-900 via-[#0d1829] to-slate-900 ">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:6rem_6rem]"></div>
      </div>
      
      <div className="child_container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full mb-8 border border-[#26A6D8]/30">
            <Grid3x3 className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">OUR SERVICES</span>
          </div>
          
          <h2 className="title font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#3db5e3] to-cyan-400">
              Comprehensive Solutions
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We deliver comprehensive digital solutions across the full spectrum of software development, design, and marketing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              viewport={{ once: true }}
              onClick={() => setSelectedService(service)}
              className="group relative cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-3xl`}></div>
              
              <div className="relative h-full p-7 bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 hover:border-[#26A6D8]/50 transition-all duration-500 group-hover:transform group-hover:-translate-y-2 group-hover:shadow-2xl">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#26A6D8] transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {service.description.substring(0, 80)}...
                </p>
                
                <div className="flex items-center text-[#26A6D8] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-10 max-w-3xl w-full relative border border-[#26A6D8]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-700/50 hover:bg-[#26A6D8]/20 border border-[#26A6D8]/30 hover:border-[#26A6D8] flex items-center justify-center transition-all group"
              >
                <X className="w-6 h-6 text-slate-400 group-hover:text-[#26A6D8]" />
              </button>
              
              <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${selectedService.color} flex items-center justify-center mb-6 shadow-xl`}>
                <selectedService.icon className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-4xl font-bold text-white mb-4">{selectedService.name}</h3>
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

              <Link to="/services">
              <button 
                className="mt-8 w-full py-4 px-6 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#26A6D8]/30 transition-all"
                onClick={() => setSelectedService(null)}
              >
                Get Started
              </button>
              </Link>

            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ServicesSection;
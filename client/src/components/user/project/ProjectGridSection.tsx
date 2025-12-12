import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

const projects = [
  {
    title: "Business Transfer Hub",
    description: "AI-powered code assistant for junior developers learning JavaScript.",
    image: "/projects/BTH.png",
    tags: ["MERN", "Tailwind", "PostgresSQL","Vite"],
    link: "https://businesstransferhub.com/",
  },
  {
    title: "TCF Canada",
    description: "A SaaS platform for live stock tracking, insights, and alerts.",
    image: "/projects/TCFCanada.png",
    tags: ["WordPress","Bootstrap","Php"],
    link: "https://tcfcanada.org/",
  },
  {
    title: "Premium Vanity",
    description: "POS system with sales, inventory, and customer analytics dashboard.",
    image: "/projects/PremiumVanity.png",
    tags: ["Laravel", "Vue.js", "MySQL"],
    link: "https://www.premiumvanity.ca/",
  },
  {
    title: "The Carpet Centre",
    description: "A fitness and diet tracking mobile app with personalized AI suggestions.",
    image: "/projects/theCarpetCenter.png",
    tags: ["WordPress","Bootstrap","Php"],
    link: "https://carpetcentrehouse.co.uk/",
  },
  
];

const ProjectGridSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden isolate_container">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-300/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className=" relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Zap className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">OUR WORK</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Featured</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Projects
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            Explore our portfolio of innovative solutions built with cutting-edge technology
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-[#26A6D8] transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-[#26A6D8]/10 text-[#26A6D8] text-xs px-3 py-1.5 rounded-full font-medium border border-[#26A6D8]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-[#26A6D8] font-semibold text-sm group-hover:gap-3 transition-all"
                >
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGridSection;
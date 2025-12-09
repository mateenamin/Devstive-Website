import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

const caseStudies = [
  {
    title: "EduSphere LMS",
    subtitle: "E-learning platform for schools",
    description:
      "A scalable learning management system for online classes, video lessons, quizzes, and student analytics. Built with React, Node.js, and MongoDB.",
    image: "/projects/edusphere.png",
    link: "#",
    gradient: "from-[#26A6D8] to-blue-500"
  },
  {
    title: "AI Document Scanner",
    subtitle: "OCR + AI tagging app",
    description:
      "A smart mobile app that extracts, classifies, and stores document data using OCR and OpenAI-powered entity recognition. Built with React Native and Python FastAPI.",
    image: "/projects/ai-docscan.png",
    link: "#",
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    title: "FinEdge Dashboard",
    subtitle: "Real-time finance tracking",
    description:
      "Custom admin dashboard for tracking expenses, invoices, and cash flow across multiple branches. Built with Next.js, Tailwind, PostgreSQL, and Chart.js.",
    image: "/projects/finedge.png",
    link: "#",
    gradient: "from-emerald-500 to-teal-500"
  },
];

const ProjectsCaseStudiesSection: React.FC = () => {
  return (
    <section className="relative w-full bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden py-20 px-6 md:px-12">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Zap className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">SUCCESS STORIES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Our Projects &</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Case Studies
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            Real solutions, real impact — see how we've helped businesses transform their ideas into reality
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((project, i) => (
            <motion.div
              key={i}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Image with gradient overlay */}
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-[#26A6D8] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#26A6D8] font-semibold mb-3">{project.subtitle}</p>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-[#26A6D8] font-semibold text-sm group-hover:gap-3 transition-all"
                >
                  View Case Study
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

export default ProjectsCaseStudiesSection;
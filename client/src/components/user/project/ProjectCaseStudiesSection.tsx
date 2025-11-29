// components/ProjectsCaseStudiesSection.tsx
import React from "react";
import { motion } from "framer-motion";

const caseStudies = [
  {
    title: "EduSphere LMS",
    subtitle: "E-learning platform for schools",
    description:
      "A scalable learning management system for online classes, video lessons, quizzes, and student analytics. Built with React, Node.js, and MongoDB.",
    image: "/projects/edusphere.png",
    link: "#",
  },
  {
    title: "AI Document Scanner",
    subtitle: "OCR + AI tagging app",
    description:
      "A smart mobile app that extracts, classifies, and stores document data using OCR and OpenAI-powered entity recognition. Built with React Native and Python FastAPI.",
    image: "/projects/ai-docscan.png",
    link: "#",
  },
  {
    title: "FinEdge Dashboard",
    subtitle: "Real-time finance tracking",
    description:
      "Custom admin dashboard for tracking expenses, invoices, and cash flow across multiple branches. Built with Next.js, Tailwind, PostgreSQL, and Chart.js.",
    image: "/projects/finedge.png",
    link: "#",
  },
];

const ProjectsCaseStudiesSection: React.FC = () => {
  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
         <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="subheading text-center font-semibold mb-8"
                > 
                   Our Projects &<span className="text-indigo-600"> Case Studies</span>
                </motion.h2>
       

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((project, i) => (
            <motion.div
              key={i}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-700">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-2">{project.subtitle}</p>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="text-indigo-600 font-medium text-sm hover:underline"
                >
                  View Case Study →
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

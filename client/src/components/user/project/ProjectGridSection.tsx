// components/ProjectGridSection.tsx
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "HealthTrack App",
    description: "A fitness and diet tracking mobile app with personalized AI suggestions.",
    image: "/projects/healthtrack.png",
    tags: ["React Native", "Firebase", "OpenAI"],
    link: "#",
  },
  {
    title: "MarketWise",
    description: "A SaaS platform for live stock tracking, insights, and alerts.",
    image: "/projects/marketwise.png",
    tags: ["Next.js", "TailwindCSS", "PostgreSQL"],
    link: "#",
  },
  {
    title: "CodeSpark AI",
    description: "AI-powered code assistant for junior developers learning JavaScript.",
    image: "/projects/codespark.png",
    tags: ["React", "LangChain", "Vite"],
    link: "#",
  },
  {
    title: "SmartStore POS",
    description: "POS system with sales, inventory, and customer analytics dashboard.",
    image: "/projects/smartstore.png",
    tags: ["Laravel", "Vue.js", "MySQL"],
    link: "#",
  },
];

const ProjectGridSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
         <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading text-center font-semibold mb-8"
        > 
          Featured <span className="text-indigo-600">Projects</span>
        </motion.h2>
       

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="rounded-lg overflow-hidden shadow hover:shadow-lg bg-gray-50 transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-700">{project.title}</h3>
                <p className="text-gray-600 text-sm my-2">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="text-indigo-600 text-sm font-medium hover:underline"
                >
                  View Project →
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

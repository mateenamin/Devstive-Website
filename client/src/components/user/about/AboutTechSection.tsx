import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Sparkles } from "lucide-react";

// Tech categories with example technologies
const techCategories = [
  {
    name: "Frontend",
    technologies: [
      "React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", 
      "Redux", "Material UI", "Vite", "HTML5", "CSS3"
    ],
    color: "from-[#26A6D8] to-[#1e8fc4]"
  },
  {
    name: "Backend",
    technologies: [
      "Node.js", "Express", "Laravel", "PHP", "Python", 
      "FastAPI", "GraphQL", "NestJS", "Java", "Spring Boot"
    ],
    color: "from-[#1e8fc4] to-[#1a7fba]"
  },
  {
    name: "Mobile",
    technologies: [
      "Flutter", "React Native", "Dart", "Swift", "Kotlin",
      "iOS", "Android", "Xamarin", "Ionic", "PWA"
    ],
    color: "from-[#1a7fba] to-cyan-600"
  },
  {
    name: "Database",
    technologies: [
      "PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase",
      "Supabase", "SQLite", "Oracle", "Mongoose", "Prisma"
    ],
    color: "from-cyan-500 to-[#26A6D8]"
  },
  {
    name: "Cloud & DevOps",
    technologies: [
      "AWS", "Google Cloud", "Docker", "Jenkins", "GitLab",
      "GitHub", "BitBucket", "NGINX", "CI/CD", "Kubernetes"
    ],
    color: "from-[#26A6D8] to-blue-500"
  },
  {
    name: "Design & Tools",
    technologies: [
      "Figma", "Adobe XD", "Illustrator", "Photoshop", "Canva",
      "Premiere Pro", "After Effects", "Framer", "Sketch", "InVision"
    ],
    color: "from-blue-500 to-[#1e8fc4]"
  }
];

const AboutTechSection = () => {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-900 via-[#0d1829] to-slate-900 py-24 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-[#26A6D8]/15 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/15 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full mb-8 border border-[#26A6D8]/30">
            <Code className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">TECHNOLOGY STACK</span>
          </div>

          <h2 className="text-6xl lg:text-7xl font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#3db5e3] to-cyan-400">
              Tools &
            </span>
            <br />
            <span className="text-white">Technologies We Use</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Our team combines experience with modern stacks to build scalable, secure, and intuitive digital solutions across industries
          </p>
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {techCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-3xl`}></div>

              {/* Card */}
              <div className="relative h-full p-8 bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 hover:border-[#26A6D8]/50 transition-all duration-500 group-hover:transform group-hover:-translate-y-2">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#26A6D8] transition-colors">
                    {category.name}
                  </h3>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech, i) => (
                    <motion.div
                      key={i}
                      onMouseEnter={() => setHoveredTech(`${idx}-${i}`)}
                      onMouseLeave={() => setHoveredTech(null)}
                      whileHover={{ scale: 1.05 }}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                        hoveredTech === `${idx}-${i}`
                          ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20"
        >
          <p className="text-lg text-slate-400 mb-6">
            Don't see your preferred technology? We're always learning and adapting.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-[#26A6D8]/40 transition-all duration-500 hover:scale-105">
            Discuss Your Tech Stack
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTechSection;
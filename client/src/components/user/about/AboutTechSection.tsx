import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Sparkles, ArrowRight } from "lucide-react";

const techCategories = [
  {
    name: "Frontend",
    technologies: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Redux", "Material UI", "Vite", "HTML5", "CSS3"],
    color: "from-[#26A6D8] to-[#1e8fc4]",
  },
  {
    name: "Backend",
    technologies: ["Node.js", "Express", "Laravel", "PHP", "Python", "FastAPI", "GraphQL", "NestJS", "Java", "Spring Boot"],
    color: "from-[#1e8fc4] to-[#1a7fba]",
  },
  {
    name: "Mobile",
    technologies: ["Flutter", "React Native", "Dart", "Swift", "Kotlin", "iOS", "Android", "Xamarin", "Ionic", "PWA"],
    color: "from-[#1a7fba] to-cyan-600",
  },
  {
    name: "Database",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase", "Supabase", "SQLite", "Oracle", "Mongoose", "Prisma"],
    color: "from-cyan-500 to-[#26A6D8]",
  },
  {
    name: "Cloud & DevOps",
    technologies: ["AWS", "Google Cloud", "Docker", "Jenkins", "GitLab", "GitHub", "BitBucket", "NGINX", "CI/CD", "Kubernetes"],
    color: "from-[#26A6D8] to-blue-500",
  },
  {
    name: "Design & Tools",
    technologies: ["Figma", "Adobe XD", "Illustrator", "Photoshop", "Canva", "Premiere Pro", "After Effects", "Framer", "Sketch", "InVision"],
    color: "from-blue-500 to-[#1e8fc4]",
  },
];

const AboutTechSection = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-32 overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black_70%,transparent_100%)]"></div>
      </div>

      {/* Animated Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-20 w-96 h-96 bg-[#26A6D8]/20 rounded-full mix-blend-multiply filter blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#26A6D8]/10 backdrop-blur-xl rounded-full mb-8 border border-[#26A6D8]/30 shadow-xl">
            <Code className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">TECHNOLOGY STACK</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-cyan-400 to-blue-400">
              Tools &
            </span>
            <br />
            <span className="text-white">Technologies We Master</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our team combines expertise with cutting-edge stacks to build scalable, secure, and intuitive digital solutions
          </p>
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {techCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-25 transition-opacity duration-700 blur-2xl rounded-3xl`}></div>

              {/* Card */}
              <div className="relative h-full p-8 bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 group-hover:border-[#26A6D8]/70 transition-all duration-700 group-hover:transform group-hover:-translate-y-3">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    whileHover={{ rotate: 180, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg relative`}
                  >
                    <Sparkles className="w-7 h-7 text-white" />
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-700`}></div>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#26A6D8] transition-colors duration-500">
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
                      whileHover={{ scale: 1.08, y: -2 }}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-500 cursor-pointer ${
                        hoveredTech === `${idx}-${i}`
                          ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                          : 'bg-slate-700/70 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Line */}
                <div className="mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#26A6D8] to-transparent transition-all duration-700 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-24"
        >
          <p className="text-lg text-slate-400 mb-6">
            Don't see your preferred technology? We're always learning and adapting.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-10 py-5 bg-gradient-to-r from-[#26A6D8] to-cyan-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-[#26A6D8]/50 transition-all duration-500 flex items-center gap-2 mx-auto"
          >
            Discuss Your Tech Stack
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTechSection;
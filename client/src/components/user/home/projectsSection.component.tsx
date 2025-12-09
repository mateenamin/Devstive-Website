import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Code, Monitor, Smartphone, Database, Sparkles, Layers, Cloud } from 'lucide-react';

const TechnologySection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const techCategories = [
    {
      title: "Frontend Development",
      description: "Beautiful, responsive interfaces",
      techs: ["React.js & Next.js", "Vue.js & Nuxt.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
      icon: Monitor,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend Engineering",
      description: "Robust server-side solutions",
      techs: ["Node.js & Express", "Laravel & PHP", "Spring Boot", "Python & Django", "NestJS"],
      icon: Database,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Mobile Development",
      description: "Native & cross-platform apps",
      techs: ["Flutter", "React Native", "iOS & Android", "Progressive Web Apps"],
      icon: Smartphone,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Cloud & DevOps",
      description: "Scalable infrastructure",
      techs: ["AWS & Azure", "Firebase", "Docker & Kubernetes", "CI/CD Pipelines", "Vercel & Netlify"],
      icon: Cloud,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Databases",
      description: "Data management solutions",
      techs: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Supabase"],
      icon: Layers,
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "AI & Design",
      description: "Intelligence meets creativity",
      techs: ["OpenAI Integration", "LangChain & ML", "Figma & Adobe XD", "Framer", "UI/UX Design"],
      icon: Sparkles,
      color: "from-yellow-500 to-amber-500"
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-24 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-20 w-96 h-96 bg-[#26A6D8]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full mb-6 border border-[#26A6D8]/20">
            <Code className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">TECHNOLOGY STACK</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Cutting-Edge
            </span>
            <br />
            <span className="text-slate-900">Technology Arsenal</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Leveraging the most powerful tools and frameworks to build exceptional digital experiences
          </p>
        </motion.div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
          {/* Featured Large Card - Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 lg:row-span-2 group relative overflow-hidden rounded-3xl p-10 bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] shadow-2xl hover:shadow-[#26A6D8]/30 transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
            
            <div className="relative z-10">
              <div className="inline-flex w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm items-center justify-center mb-6">
                <Monitor className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4">Frontend Development</h3>
              <p className="text-white/90 text-lg mb-8">Creating stunning, responsive, and performant user interfaces</p>
              
              <div className="space-y-3">
                {["React.js & Next.js", "Vue.js & Nuxt.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"].map((tech, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3"
                  >
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white font-medium">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Top Right Cards */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 group relative overflow-hidden rounded-3xl p-8 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 hover:border-[#26A6D8]/40 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-10 flex items-start gap-6">
              <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 items-center justify-center flex-shrink-0 shadow-lg">
                <Database className="w-7 h-7 text-white" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Backend Engineering</h3>
                <p className="text-slate-600 mb-4">Scalable and secure server-side architecture</p>
                <div className="flex flex-wrap gap-2">
                  {["Node.js", "Laravel", "Spring Boot", "Python", "NestJS"].map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 text-sm font-semibold rounded-full border border-purple-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Middle Right Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-4 group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="relative z-10">
              <div className="inline-flex w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm items-center justify-center mb-4">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Mobile Apps</h3>
              <p className="text-white/90 mb-4">Cross-platform excellence</p>
              
              <div className="space-y-2">
                {["Flutter", "React Native", "iOS & Android"].map((tech, i) => (
                  <div key={i} className="flex items-center gap-2 text-white">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                    <span className="font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-3 group relative overflow-hidden rounded-3xl p-8 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 hover:border-orange-400/40 hover:-translate-y-1"
          >
            <div className="relative z-10">
              <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 items-center justify-center mb-4 shadow-lg">
                <Cloud className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {["AWS", "Docker", "CI/CD"].map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-4 group relative overflow-hidden rounded-3xl p-8 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 hover:border-indigo-400/40 hover:-translate-y-1"
          >
            <div className="relative z-10">
              <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 items-center justify-center mb-4 shadow-lg">
                <Layers className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Databases</h3>
              <div className="space-y-2">
                {["PostgreSQL", "MongoDB", "Redis", "Supabase"].map((tech, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-indigo-500" />
                    <span className="font-medium text-sm">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="relative z-10">
              <div className="inline-flex w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">AI & Design Excellence</h3>
              <p className="text-white/90 mb-4">Where intelligence meets creativity</p>
              
              <div className="flex flex-wrap gap-2">
                {["OpenAI", "LangChain", "Figma", "Adobe XD", "UI/UX"].map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TechnologySection;
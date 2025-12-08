
import { motion } from 'framer-motion';
import { CheckCircle, Code,  Monitor, Smartphone, Database,  Sparkles, } from 'lucide-react';



// Technology Stack - Modern Masonry Layout
const TechnologySection = () => {
  const techCategories = [
    {
      title: "Frontend",
      techs: ["React.js, Next.js, Vue.js", "TypeScript, Tailwind CSS", "HTML5, CSS3"],
      icon: Monitor,
      size: "large"
    },
    {
      title: "Backend",
      techs: ["Node.js, Express, NestJS", "Laravel, PHP, Spring Boot", "Python, Django, FastAPI"],
      icon: Database,
      size: "large"
    },
    {
      title: "Mobile & Cloud",
      techs: ["Flutter, React Native", "AWS, Firebase, Vercel", "Docker, CI/CD Pipelines"],
      icon: Smartphone,
      size: "medium"
    },
    {
      title: "Databases",
      techs: ["PostgreSQL, MongoDB", "Redis, MySQL", "Supabase"],
      icon: Database,
      size: "small"
    },
    {
      title: "AI & Design",
      techs: ["OpenAI, LangChain, ML", "Figma, Adobe XD", "Framer"],
      icon: Sparkles,
      size: "medium"
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-cyan-50/20 to-blue-50/30 py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full mb-8 border border-[#26A6D8]/20">
            <Code className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">TECHNOLOGY STACK</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Enterprise-Grade
            </span>
            <br />
            <span className="text-slate-900">Technology</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We engineer scalable, secure, and high-performing solutions using proven, industry-leading technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {techCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className={`
                ${category.size === 'large' ? 'md:col-span-2' : ''}
                ${category.size === 'medium' ? 'md:col-span-1' : ''}
                group relative overflow-hidden rounded-3xl p-8 
                bg-white shadow-lg hover:shadow-2xl transition-all duration-500
                border border-[#26A6D8]/10 hover:border-[#26A6D8]/40
                hover:-translate-y-2
              `}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#26A6D8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-5 group-hover:text-[#26A6D8] transition-colors">{category.title}</h3>
                
                <div className="space-y-3">
                  {category.techs.map((tech, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#26A6D8] mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnologySection;
import { motion } from 'framer-motion';
import { CheckCircle, Code, Palette, Rocket, Sparkles, Zap} from 'lucide-react';

// About Section - Asymmetric Layout with Animated Elements
const AboutSection = () => {
  const services = [
    "Web Development",
    "App Development",
    "SEO & Digital Marketing",
    "Quality Assurance (QA)",
    "Custom Software",
    "AI Solutions",
    "UI/UX Design",
    "Content Writing",
  ];

  return (
    <div className="relative  bg-gradient-to-br from-white pb-1 via-cyan-50/30 to-blue-50/40 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      
      <div className="container mx-auto child_container">
        <div className="flex flex-col-reverse md:flex-row gap-20 items-center ">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 z-10 w-full md:w-1/2"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20">
              <Sparkles className="w-5 h-5 text-[#26A6D8]" />
              <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">ABOUT DEVSTIVE</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-extrabold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
                Be the Market
              </span>
              <br />
              <span className="text-slate-900">Leader</span>
            </h2>

            <div className="space-y-5 text-slate-700 text-lg leading-relaxed">
              <p className="font-medium">
                Stay ahead of the competition with cutting-edge technology and innovative solutions. We transform visions into reality by bringing <span className="text-[#26A6D8] font-semibold">innovation, efficiency, and excellence</span> to every project.
              </p>
              <p>
                Whether you're a startup scaling up or an enterprise optimizing operations, <span className="font-bold text-[#26A6D8]">Devstive</span> is your trusted technology partner delivering stress-free development with reliability, craftsmanship, and unwavering customer focus.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md border border-[#26A6D8]/10 hover:border-[#26A6D8]/30 transition-all group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-[#26A6D8] transition-colors">{service}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual - Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[300px] w-full md:w-1/2"
          >
            {/* Center Core */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="w-48 h-48 rounded-3xl bg-gradient-to-br from-[#26A6D8] via-[#1e8fc4] to-[#1a7fba] shadow-2xl flex items-center justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]"></div>
                <Zap className="w-24 h-24 text-white relative z-10" />
              </motion.div>
            </div>

            {/* Orbiting Elements */}
            {[
              { icon: Code, delay: 0, radius: 200, color: "from-[#26A6D8] to-blue-500" },
              { icon: Palette, delay: 2, radius: 200, color: "from-[#1e8fc4] to-cyan-500" },
              { icon: Rocket, delay: 4, radius: 200, color: "from-[#1a7fba] to-blue-600" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: item.delay
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div style={{ marginTop: `-${item.radius}px` }}>
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} shadow-xl flex items-center justify-center`}>
                    <item.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
export default AboutSection;
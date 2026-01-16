import { motion } from "framer-motion";
import { Lightbulb, Target, ShieldCheck, Sparkles } from "lucide-react";
import {Link} from "react-router-dom"
const items = [
  {
    title: "Our Mission",
    icon: Target,
    description:
      "To empower businesses with smart, scalable, and secure technology solutions that simplify processes and maximize impact.",
    highlights: ["Innovation-driven", "Client-focused", "Agile approach"],
    gradient: "from-[#26A6D8] to-[#1e8fc4]",
  },
  {
    title: "Our Vision",
    icon: Lightbulb,
    description:
      "To become a global leader in software innovation by continuously delivering value-driven digital experiences.",
    highlights: ["Global reach", "Cutting-edge tech", "Sustainable growth"],
    gradient: "from-[#1e8fc4] to-cyan-500",
  },
  {
    title: "Our Values",
    icon: ShieldCheck,
    description:
      "Integrity, creativity, and client success are at the core of everything we do. We build with transparency, passion, and precision.",
    highlights: ["Integrity", "Passion", "Collaboration"],
    gradient: "from-cyan-500 to-[#26A6D8]",
  },
];

const MissionVisionSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 isolate_container  overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full mb-8 border border-[#26A6D8]/20">
            <Sparkles className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">OUR FOUNDATION</span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Mission, Vision &
            </span>
            <br />
            <span className="text-slate-900">Core Values</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We combine experience, creativity, and modern technology to craft digital solutions that drive measurable business results
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-3xl`}></div>

              {/* Card */}
              <div className="relative h-full p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-[#26A6D8]/10 hover:border-[#26A6D8]/40 transition-all duration-500 group-hover:-translate-y-2">
                {/* Icon */}
                <div className={`inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#26A6D8] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-r from-[#26A6D8]/10 to-cyan-500/10 text-[#26A6D8] text-sm font-semibold rounded-full border border-[#26A6D8]/20"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
                  <div className={`w-full h-full bg-gradient-to-br ${item.gradient} rounded-bl-[100px]`}></div>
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
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-slate-600 mb-6">
            Ready to experience the Devstive difference?
          </p>
           <Link to="/services">
          <button className="px-8 py-4 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-[#26A6D8]/40 transition-all duration-500 hover:scale-105">
            Start Your Project
          </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
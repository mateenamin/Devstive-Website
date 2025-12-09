import { motion } from "framer-motion";
import {
  ShieldCheck,
  Rocket,
  Users,
  Brain,
  TrendingUp,
  Activity,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    title: "Client-First Approach",
    description: "We prioritize transparency, feedback, and tailored solutions that match your exact business goals.",
    icon: Users,
    color: "from-[#26A6D8] to-[#1e8fc4]",
  },
  {
    title: "Innovative Development",
    description: "We embrace modern tools like AI, automation, and cloud to keep your solutions future-ready.",
    icon: Rocket,
    color: "from-[#1e8fc4] to-[#1a7fba]",
  },
  {
    title: "Secure & Scalable",
    description: "Our code is clean, secure, and built for scale — whether you're serving 10 users or 10 million.",
    icon: ShieldCheck,
    color: "from-[#1a7fba] to-cyan-600",
  },
  {
    title: "AI & Automation Ready",
    description: "We seamlessly integrate AI, NLP, and automation into digital systems for smart performance.",
    icon: Brain,
    color: "from-cyan-500 to-[#26A6D8]",
  },
  {
    title: "Results-Driven Teams",
    description: "We don't just build — we measure. Our strategies aim to reduce cost, improve UX, and grow engagement.",
    icon: TrendingUp,
    color: "from-[#26A6D8] to-blue-500",
  },
  {
    title: "Agile & Responsive",
    description: "We follow modern Agile and DevOps practices to deliver fast and adapt to your changing needs.",
    icon: Activity,
    color: "from-blue-500 to-[#1e8fc4]",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(38,166,216,0.3),rgba(255,255,255,0))]"></div>
      </div>

      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl"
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
            <CheckCircle className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">WHY DEVSTIVE</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
            <span className="text-white">Why Choose</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-cyan-400 to-blue-400">
              Devstive?
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We combine creativity, modern technology, and agile methodology to deliver solutions that are scalable, secure, and visually stunning
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <motion.div
                className={`absolute -inset-1 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-2xl rounded-3xl`}
                whileHover={{ scale: 1.05 }}
              />

              {/* Card */}
              <div className="relative h-full p-8 bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 group-hover:border-[#26A6D8]/70 transition-all duration-700 group-hover:transform group-hover:-translate-y-3 group-hover:shadow-2xl">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg relative`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-700`}></div>
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#26A6D8] transition-colors duration-500">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                  {feature.description}
                </p>

                {/* Animated Line */}
                <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#26A6D8] via-cyan-400 to-transparent transition-all duration-700 rounded-full"></div>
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
          className="mt-24 text-center"
        >
          <div className="inline-block p-8 bg-slate-800/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 hover:border-[#26A6D8]/50 transition-all duration-500 group">
            <p className="text-xl text-slate-300 mb-4">
              Trusted by businesses worldwide to deliver exceptional results
            </p>
            <div className="flex items-center justify-center gap-3 text-[#26A6D8] font-bold text-lg">
              <CheckCircle className="w-6 h-6" />
              <span>99% Client Satisfaction Rate</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
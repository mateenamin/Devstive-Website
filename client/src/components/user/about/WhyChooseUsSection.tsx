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
    description:
      "We prioritize transparency, feedback, and tailored solutions that match your exact business goals.",
    icon: Users,
    color: "from-[#26A6D8] to-[#1e8fc4]",
  },
  {
    title: "Innovative Development",
    description:
      "We embrace modern tools like AI, automation, and cloud to keep your solutions future-ready.",
    icon: Rocket,
    color: "from-[#1e8fc4] to-[#1a7fba]",
  },
  {
    title: "Secure & Scalable",
    description:
      "Our code is clean, secure, and built for scale — whether you're serving 10 users or 10 million.",
    icon: ShieldCheck,
    color: "from-[#1a7fba] to-cyan-600",
  },
  {
    title: "AI & Automation Ready",
    description:
      "We seamlessly integrate AI, NLP, and automation into digital systems for smart performance.",
    icon: Brain,
    color: "from-cyan-500 to-[#26A6D8]",
  },
  {
    title: "Results-Driven Teams",
    description:
      "We don't just build — we measure. Our strategies aim to reduce cost, improve UX, and grow engagement.",
    icon: TrendingUp,
    color: "from-[#26A6D8] to-blue-500",
  },
  {
    title: "Agile & Responsive",
    description:
      "We follow modern Agile and DevOps practices to deliver fast and adapt to your changing needs.",
    icon: Activity,
    color: "from-blue-500 to-[#1e8fc4]",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-900 via-[#0d1829] to-slate-900 py-24 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-[#26A6D8]/15 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-cyan-500/15 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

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
            <CheckCircle className="w-4 h-4 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#26A6D8] tracking-wider">WHY DEVSTIVE</span>
          </div>

          <h2 className="text-6xl lg:text-7xl font-extrabold mb-6">
            <span className="text-white">Why Choose</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#3db5e3] to-cyan-400">
              Devstive?
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We combine creativity, modern technology, and agile methodology to deliver solutions that are scalable, secure, and visually stunning
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-3xl`}></div>

              {/* Card */}
              <div className="relative h-full p-8 bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 hover:border-[#26A6D8]/50 transition-all duration-500 group-hover:transform group-hover:-translate-y-2 group-hover:shadow-2xl">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#26A6D8] transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#26A6D8] to-transparent transition-all duration-500 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-block p-8 bg-slate-800/40 backdrop-blur-md rounded-3xl border border-slate-700/50">
            <p className="text-xl text-slate-300 mb-2">
              Trusted by businesses worldwide to deliver exceptional results
            </p>
            <div className="flex items-center justify-center gap-2 text-[#26A6D8] font-bold text-lg">
              <CheckCircle className="w-5 h-5" />
              <span>99% Client Satisfaction Rate</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
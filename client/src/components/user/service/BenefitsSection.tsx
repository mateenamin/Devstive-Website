import { motion } from 'framer-motion';
import {  
  Rocket, 
  ShieldCheck,
  Timer,
  Users,
  Brain,
  BadgeCheck,
  Zap,
} from 'lucide-react';

// Benefits Section - Light theme with glassmorphism
const BenefitsSection = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "Secure & Reliable",
      description: "We implement industry-grade security and robust backend architecture for long-term reliability.",
      gradient: "from-[#26A6D8] to-blue-500"
    },
    {
      icon: Timer,
      title: "On-Time Delivery",
      description: "We follow agile practices and realistic timelines to ship fast — without compromising quality.",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description: "We listen first, build later. Every project is shaped around your unique business goals.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: Brain,
      title: "AI-Driven Innovation",
      description: "We leverage modern AI tools like OpenAI, NLP, LangChain, and automation for smarter apps.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: BadgeCheck,
      title: "Quality First",
      description: "Manual + automated QA at every phase ensures bug-free, high-performance releases.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Rocket,
      title: "Scalable Architecture",
      description: "From MVP to enterprise-grade, our tech stack supports scaling without rewriting.",
      gradient: "from-orange-500 to-red-500"
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden py-20">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Zap className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">WHY CHOOSE US</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Built on</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Excellence & Trust
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            We don't just deliver services — we deliver results that transform businesses and exceed expectations
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30 h-full">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
                
                {/* Icon */}
                <div className="relative mb-5">
                  <div className={`inline-flex w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#26A6D8] transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default BenefitsSection;
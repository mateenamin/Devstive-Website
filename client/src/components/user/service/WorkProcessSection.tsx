import { motion} from 'framer-motion';
import { 
  SearchCheck,
  PenTool,
  Code2,
  SendHorizonal,
  Sparkles
} from 'lucide-react';



// Work Process Section
const WorkProcessSection = () => {
  const steps = [
    {
      title: "Discover & Define",
      icon: SearchCheck,
      description: "We start by understanding your vision, business goals, and user needs to define the scope and tech strategy.",
      gradient: "from-[#26A6D8] to-blue-500",
      number: "01"
    },
    {
      title: "Design & Prototype",
      icon: PenTool,
      description: "Our UI/UX team creates user flows, wireframes, and high-fidelity designs that are intuitive and engaging.",
      gradient: "from-pink-500 to-rose-500",
      number: "02"
    },
    {
      title: "Develop & Integrate",
      icon: Code2,
      description: "Using agile methodologies, we develop scalable, secure, and test-driven software — integrated with AI or APIs where needed.",
      gradient: "from-blue-600 to-indigo-600",
      number: "03"
    },
    {
      title: "Launch & Support",
      icon: SendHorizonal,
      description: "We deploy your product with care, monitor it in real-time, and offer long-term support, updates, and DevOps optimization.",
      gradient: "from-green-500 to-emerald-600",
      number: "04"
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/30 to-blue-50/40 overflow-hidden py-20">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-cyan-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Sparkles className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">HOW WE WORK</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Our Proven</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-cyan-600 to-blue-600">
              Development Process
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            A structured approach from discovery to deployment, ensuring quality at every stage of your project
          </motion.p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#26A6D8] via-pink-500 via-blue-600 to-green-500 transform -translate-y-1/2 opacity-20"></div>
          
          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30 group">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#26A6D8] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20">
                {/* Number Badge */}
                <div className="absolute -top-3 -left-3 w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>

                <div className="ml-6">
                  {/* Icon */}
                  <div className={`inline-flex w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} items-center justify-center mb-4`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default WorkProcessSection;
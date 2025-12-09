import { motion } from "framer-motion";
import { Quote, Zap, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "CTO, InnovateX",
    quote:
      "The Devstive team built our LMS platform flawlessly. Excellent delivery, great communication, and strong technical skills!",
    project: "EduSphere LMS",
    image: "/clients/sarah.png",
    rating: 5,
  },
  {
    name: "Ali Khan",
    role: "CEO, TechNova",
    quote:
      "Our AI tool wouldn't exist without Devstive. They solved complex NLP problems and delivered clean results — highly recommend.",
    project: "AI Document Scanner",
    image: "/clients/ali.png",
    rating: 5,
  },
  {
    name: "Fatima Noor",
    role: "Product Manager, GreenApps",
    quote:
      "They built us a custom dashboard that transformed our operations. Everything from UI to performance was top-notch.",
    project: "FinEdge Dashboard",
    image: "/clients/fatima.png",
    rating: 5,
  },
];

const ProjectTestimonialsSection: React.FC = () => {
  return (
    <section className="relative w-full bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden py-20 px-6 md:px-12">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Zap className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">TESTIMONIALS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Here's What Our</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Clients Say
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            Don't just take our word for it — hear from the businesses we've helped succeed
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#26A6D8] to-blue-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"></div>

              {/* Quote Icon */}
              <div className="relative inline-flex w-12 h-12 rounded-xl bg-gradient-to-br from-[#26A6D8] to-blue-500 items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="italic text-slate-600 mb-6 leading-relaxed">
                "{t.quote}"
              </p>

              {/* Client Info */}
              <div className="flex flex-col items-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-[#26A6D8]/20 mb-3"
                />
                <h4 className="font-bold text-slate-900 text-lg">{t.name}</h4>
                <p className="text-sm text-slate-500 mb-2">{t.role}</p>
                <div className="inline-block px-3 py-1 bg-[#26A6D8]/10 rounded-full">
                  <p className="text-xs text-[#26A6D8] font-semibold">
                    {t.project}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectTestimonialsSection;
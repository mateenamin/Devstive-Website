import { motion } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";

const timeline = [
  {
    year: "2019",
    title: "Devstive Founded",
    description: "Started with a small team passionate about software innovation and solving real-world problems.",
  },
  {
    year: "2020",
    title: "First SaaS Platform Delivered",
    description: "Launched our first end-to-end SaaS solution for a logistics company with multi-tenant architecture.",
  },
  {
    year: "2021",
    title: "Team Expansion",
    description: "Scaled our team with engineers, designers, and QA specialists across web, mobile, and cloud stacks.",
  },
  {
    year: "2022",
    title: "AI Integration & Global Clients",
    description: "Integrated OpenAI into client platforms, expanded to serve clients across 3 continents.",
  },
  {
    year: "2023",
    title: "Product Launches & Partnerships",
    description: "Rolled out proprietary tools and collaborated with global partners on finance, health, and ed-tech products.",
  },
  {
    year: "2024",
    title: "Scaling Vision",
    description: "Focused on product-led growth, DevOps automation, and sustainable innovation in AI and B2B systems.",
  },
  {
    year: "2025",
    title: "AI-Driven SaaS Ecosystem",
    description: "Launching a suite of AI-powered SaaS products, expanding cloud-native infrastructure, and enhancing enterprise-grade security.",
  },
  {
    year: "2026+",
    title: "Global Innovation Hub",
    description: "Becoming a recognized global hub for AI and SaaS innovation — driving sustainable growth, open-source contributions, and strategic global partnerships.",
  },
];

const TimelineSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-cyan-50/20 to-blue-50/30 py-24 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-cyan-300/15 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10">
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
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">OUR JOURNEY</span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="text-slate-900">Our Journey</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Through the Years
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From a small passionate team to a global innovation partner — see how we've grown
          </p>
        </motion.div>

        {/* Mobile Timeline */}
        <div className="block lg:hidden max-w-3xl mx-auto">
          <div className="relative border-l-4 border-[#26A6D8]/30 ml-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-12 pl-10 relative group"
              >
                {/* Dot */}
                <div className="absolute -left-[18px] top-2 w-8 h-8 bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] rounded-full flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform">
                  <CalendarDays className="text-white w-4 h-4" />
                </div>

                {/* Card */}
                <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl border border-[#26A6D8]/10 hover:border-[#26A6D8]/30 transition-all">
                  <div className="inline-block px-4 py-1 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white text-sm font-bold rounded-full mb-3">
                    {item.year}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          <div className="relative max-w-7xl mx-auto">
            {/* Horizontal Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#26A6D8]/20 via-[#26A6D8] to-[#26A6D8]/20 transform -translate-y-1/2"></div>

            {/* Timeline Items */}
            <div className="grid grid-cols-4 gap-8">
              {timeline.map((item, index) => {
                const isTop = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: isTop ? -30 : 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative ${isTop ? 'pb-24' : 'pt-24'}`}
                  >
                    {/* Connector Line */}
                    <div className={`absolute left-1/2 transform -translate-x-1/2 w-1 ${isTop ? 'bottom-0 top-auto h-20' : 'top-0 bottom-auto h-20'} bg-gradient-to-b from-[#26A6D8] to-transparent`}></div>

                    {/* Dot */}
                    <div className={`absolute left-1/2 transform -translate-x-1/2 ${isTop ? 'bottom-16' : 'top-16'} w-12 h-12 bg-gradient-to-br from-[#26A6D8] to-[#1e8fc4] rounded-full flex items-center justify-center shadow-xl hover:scale-125 transition-transform z-10`}>
                      <CalendarDays className="text-white w-6 h-6" />
                    </div>

                    {/* Card */}
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#26A6D8] to-cyan-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl"></div>
                      <div className="relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-[#26A6D8]/10 hover:border-[#26A6D8]/40 transition-all duration-500 group-hover:-translate-y-2">
                        <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] text-white text-lg font-bold rounded-full mb-4">
                          {item.year}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#26A6D8] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const timeline = [
  {
    year: "2019",
    title: "Softwicks Founded",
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
    description:
      "Launching a suite of AI-powered SaaS products, expanding cloud-native infrastructure, and enhancing enterprise-grade security.",
  },
  {
    year: "2026+",
    title: "Global Innovation Hub",
    description:
      "Becoming a recognized global hub for AI and SaaS innovation — driving sustainable growth, open-source contributions, and strategic global partnerships.",
  },
];

const TimelineSection: React.FC = () => {
  return (
    <div className="w-full child_container flex flex-col justify-center ">
       {/* Heading */}
        <motion.h2
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
                 className="subheading text-center font-semibold mb-8"
               > 
               Our Journey <span className="text-indigo-600">Through the Years </span>
               </motion.h2>
      
    <section className="overflow-x-auto ">
     

      {/* Mobile (Vertical) */}
      <div className="block md:hidden">
        <div className="relative border-l-2 border-indigo-300 ml-4">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="mb-10 pl-6 relative"
            >
              <div className="absolute -left-[18px] top-0 bg-white border-2 border-indigo-400 rounded-full p-1">
                <CalendarDays className="text-indigo-600 w-4 h-4" />
              </div>

              <h3 className="text-xl font-semibold text-indigo-800">{item.year}</h3>
              <h4 className="text-md font-medium text-gray-800 mt-1">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop (Horizontal) */}
      <div className="hidden md:block relative w-[1300px] mx-auto h-[400px]">
        {/* SVG Wave Line */}
        <svg
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          className="absolute top-24 left-0 w-full h-[200px] z-0"
        >
          <path
            d="M0,100 
              C150,0 150,200 300,100 
              C450,0 450,200 600,100 
              C750,0 750,200 900,100 
              C1050,0 1050,200 1200,100"
            stroke="#4f46e5"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Timeline Nodes */}
        {timeline.map((item, index) => {
          const xSpacing = 160;
          const x = 0 + index * xSpacing;
          const isEven = index % 2 === 0;
          const topOffset = isEven ? "top-[180px]" : "top-[40px] flex-col-reverse flex";

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`absolute ${topOffset} z-10 text-center w-[180px]`}
              style={{ left: `${x}px` }}
            >
              <div className="mb-2">
                <CalendarDays className="w-4 h-4 mx-auto text-indigo-600" />
              </div>
              <h3 className="font-bold text-md text-indigo-800">{item.year}</h3>
              <h4 className="font-semibold text-sm mt-1 text-gray-800">{item.title}</h4>
              <p className="text-xs mt-1 text-gray-600">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
    </div>
  );
};

export default TimelineSection;

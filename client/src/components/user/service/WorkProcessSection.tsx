import { motion } from "framer-motion";
import { SearchCheck, PenTool, Code2, SendHorizonal } from "lucide-react";

const steps = [
  {
    title: "Discover & Define",
    icon: <SearchCheck className="w-6 h-6 text-indigo-600" />,
    description:
      "We start by understanding your vision, business goals, and user needs to define the scope and tech strategy.",
  },
  {
    title: "Design & Prototype",
    icon: <PenTool className="w-6 h-6 text-pink-500" />,
    description:
      "Our UI/UX team creates user flows, wireframes, and high-fidelity designs that are intuitive and engaging.",
  },
  {
    title: "Develop & Integrate",
    icon: <Code2 className="w-6 h-6 text-blue-600" />,
    description:
      "Using agile methodologies, we develop scalable, secure, and test-driven software — integrated with AI or APIs where needed.",
  },
  {
    title: "Launch & Support",
    icon: <SendHorizonal className="w-6 h-6 text-green-600" />,
    description:
      "We deploy your product with care, monitor it in real-time, and offer long-term support, updates, and DevOps optimization.",
  },
];

const WorkProcessSection: React.FC = () => {
  return (
    <section className="w-full isolate_container bg-indigo-100/50 relative">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading font-semibold mb-8"
        >
          Our <span className="text-indigo-600">Work Process</span>
        </motion.h2>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          We follow a structured process to turn your idea into a fully functional product, covering every step from discovery to deployment.
        </p>
      </div>

      {/* Desktop Horizontal Layout */}
      <div className="hidden md:flex justify-between items-center relative">
        {/* Curved SVG Line behind cards */}
        <svg
          className="absolute top-16 left-0 w-full h-40 z-0"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 C200,0 400,200 600,100 C800,0 1000,200 1200,100"
            stroke="#4f46e5"
            strokeWidth="3"
            fill="none"
          />
        </svg>

        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative w-[22%] bg-white rounded-xl shadow-lg flex flex-col items-center text-center hover:shadow-2xl transition z-10 p-6 min-h-[260px]"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-3">
              {step.icon}
            </div>
            <span className="font-bold text-indigo-600 mb-2">Step {index + 1}</span>
            <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 flex-1">{step.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Mobile Vertical Layout */}
      <div className="md:hidden flex flex-col gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition min-h-[260px]"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-3">
              {step.icon}
            </div>
            <span className="font-bold text-indigo-600 mb-2">Step {index + 1}</span>
            <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 flex-1">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WorkProcessSection;

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Timer,
  Users,
  Brain,
  BadgeCheck,
  Rocket,
} from "lucide-react";

const benefits = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
    title: "Secure & Reliable",
    description: "We implement industry-grade security and robust backend architecture for long-term reliability.",
  },
  {
    icon: <Timer className="w-6 h-6 text-indigo-600" />,
    title: "On-Time Delivery",
    description: "We follow agile practices and realistic timelines to ship fast — without compromising quality.",
  },
  {
    icon: <Users className="w-6 h-6 text-indigo-600" />,
    title: "Client-Centric Approach",
    description: "We listen first, build later. Every project is shaped around your unique business goals.",
  },
  {
    icon: <Brain className="w-6 h-6 text-indigo-600" />,
    title: "AI-Driven Innovation",
    description: "We leverage modern AI tools like OpenAI, NLP, LangChain, and automation for smarter apps.",
  },
  {
    icon: <BadgeCheck className="w-6 h-6 text-indigo-600" />,
    title: "Quality First",
    description: "Manual + automated QA at every phase ensures bug-free, high-performance releases.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-indigo-600" />,
    title: "Scalable Architecture",
    description: "From MVP to enterprise-grade, our tech stack supports scaling without rewriting.",
  },
];

const BenefitSection: React.FC = () => {
  return (
    <section className="w-full child_container">
      <div className="max-w-6xl mx-auto text-center">
         <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading font-semibold mb-8"
        >
         Why <span className="text-indigo-600">Choose Softwicks?</span>
        </motion.h2>
       
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We don’t just deliver services — we deliver results. Here’s why businesses trust us to build their future.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;

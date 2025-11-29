import { motion } from "framer-motion";
import { MonitorSmartphone, Smartphone, BrainCog, Palette, Rocket, CheckCircle, ServerCog, Settings2 } from "lucide-react";

const services = [
  {
    title: "Web App Development",
    icon: <MonitorSmartphone className="w-8 h-8 text-indigo-600" />,
    description: "Modern, scalable, and responsive web platforms built with React, Next.js, and cutting-edge stacks.",
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone className="w-8 h-8 text-blue-500" />,
    description: "Cross-platform mobile apps with Flutter & React Native — optimized for speed and performance.",
  },
  {
    title: "AI & Automation",
    icon: <BrainCog className="w-8 h-8 text-purple-600" />,
    description: "NLP, OpenAI integration, automation pipelines, and machine learning tailored to your product vision.",
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="w-8 h-8 text-pink-500" />,
    description: "Human-centered interfaces designed in Figma, Framer, and Adobe — focused on usability and aesthetics.",
  },
  {
    title: "SEO & Digital Marketing",
    icon: <Rocket className="w-8 h-8 text-yellow-500" />,
    description: "SEO strategies, content, analytics, and paid campaigns to boost discoverability and growth.",
  },
  {
    title: "Quality Assurance & DevOps",
    icon: <CheckCircle className="w-8 h-8 text-green-600" />,
    description: "End-to-end testing, automation, CI/CD pipelines and infrastructure reliability with tools like Selenium & Docker.",
  },
  {
    title: "SaaS Platform Development",
    icon: <ServerCog className="w-8 h-8 text-cyan-600" />,
    description: "Multi-tenant SaaS solutions with subscription models, Stripe, user auth, and admin control panels.",
  },
  {
    title: "Custom Software",
    icon: <Settings2 className="w-8 h-8 text-gray-700" />,
    description: "Tailored business solutions including CRMs, ERPs, HRMS, and integration with third-party APIs or systems.",
  },
];

const ServicesGridSection: React.FC = () => {
  return (
    <section className="w-full isolate_container">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading font-semibold mb-8"
        >
          Our Core <span className="text-indigo-600">Services</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-transform transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGridSection;

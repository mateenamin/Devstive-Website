import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "CTO, InnovateX",
    quote:
      "The Softwicks team built our LMS platform flawlessly. Excellent delivery, great communication, and strong technical skills!",
    project: "EduSphere LMS",
    image: "/clients/sarah.png",
  },
  {
    name: "Ali Khan",
    role: "CEO, TechNova",
    quote:
      "Our AI tool wouldn’t exist without Softwicks. They solved complex NLP problems and delivered clean results — highly recommend.",
    project: "AI Document Scanner",
    image: "/clients/ali.png",
  },
  {
    name: "Fatima Noor",
    role: "Product Manager, GreenApps",
    quote:
      "They built us a custom dashboard that transformed our operations. Everything from UI to performance was top-notch.",
    project: "FinEdge Dashboard",
    image: "/clients/fatima.png",
  },
];

const ProjectTestimonialsSection: React.FC = () => {
  return (
    <section className="w-full bg-gray-100 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading font-semibold mb-8"
        > 
         Here what Our <span className="text-indigo-600">Clients Say</span>
        </motion.h2>
      

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Quote className="text-indigo-500 w-6 h-6 mb-3" />
              <p className="italic text-gray-600 mb-4">“{t.quote}”</p>

              <img
                src={t.image}
                alt={t.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-indigo-400 mb-2"
              />
              <h4 className="font-semibold text-gray-800">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
              <p className="text-xs text-indigo-700 mt-1 font-medium">
                Project: {t.project}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectTestimonialsSection;

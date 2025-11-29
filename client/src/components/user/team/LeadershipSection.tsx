import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const ceo = {
  name: "Mushtaq Ahmad",
  role: "Founder & CEO",
  quote: "Technology should serve people — not confuse them.",
  image: "/leadership/faizan.png",
  linkedin: "https://www.linkedin.com/in/faizan-ahmed-1542482b3/",
};

const CeoMessage: React.FC = () => {
  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* CEO Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={ceo.image}
            alt={ceo.name}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
          />
        </motion.div>

        {/* CEO Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Message from Our CEO
          </h2>
          <h4 className="text-xl font-semibold text-gray-800">{ceo.name}</h4>
          <p className="text-indigo-600 font-medium mb-4">{ceo.role}</p>
          <p className="text-gray-600 italic text-lg mb-6">“{ceo.quote}”</p>
          <a
            href={ceo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 text-sm justify-center md:justify-start transition"
          >
            <Linkedin className="w-5 h-5" /> Connect on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CeoMessage;

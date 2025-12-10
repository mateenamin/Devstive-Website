import { motion } from "framer-motion";

const ContactHeroSection: React.FC = () => {
  return (
    <section className="relative w-full  min-h-screen flex items-center justify-center px-6 md:px-12 py-12 bg-gradient-to-b from-[#dbf8ff] to-[#edf4f5] overflow-hidden">
      {/* Gradient Circles */}
      <div className="absolute top-4 left-2 w-72 h-72 bg-gradient-to-br from-[#00ADD9] via-[#F2FBFD] to-transparent rounded-full opacity-50 blur-3xl -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-4 right-2 w-100 h-100 bg-gradient-to-tr from-[#00ADD9] via-[#F2FBFD] to-transparent rounded-full opacity-50 blur-3xl translate-x-1/3 translate-y-1/3" />

      {/* Content */}
      <div className="relative max-w-5xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6"
        >
          Get In Touch With Us <br />
          <span className="bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba] text-transparent bg-clip-text">
            Let's Build Something Great
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Whether you have a question, a project idea, or want to collaborate — we're here
          to help. Reach out and let's take the next step together.
        </motion.p>
      </div>
    </section>
  );
};

export default ContactHeroSection;
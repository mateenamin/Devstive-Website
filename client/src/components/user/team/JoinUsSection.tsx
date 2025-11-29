import { motion } from "framer-motion";
import { Users, Briefcase } from "lucide-react";

const JoinUsSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.div
          className="flex items-center gap-3 text-indigo-600 font-semibold text-sm mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Users className="w-5 h-5" />
          We’re Hiring!
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Want to Work with the Best?
        </motion.h2>

        <motion.p
          className="text-gray-600 max-w-2xl mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          At <span className="font-semibold text-indigo-700">Softwicks</span>, we believe in growing together. We’re on the lookout for passionate developers, designers, and creative minds to join our mission.
        </motion.p>

        <motion.a
          href="/careers"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-md transition shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Briefcase className="w-5 h-5" />
          Explore Careers
        </motion.a>

        <p className="mt-4 text-sm text-gray-500">
          Or send your CV directly at{" "}
          <a href="mailto:dev.soft.wicks@gmail.com" className="text-indigo-600 underline">
            dev.soft.wicks@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default JoinUsSection;

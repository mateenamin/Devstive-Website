import { motion } from "framer-motion";

const ServiceCTA: React.FC = () => {
  return (
    <section className="w-full  text-indigo-800 isolate_container">
      <div className=" mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Let’s Build Something Amazing Together
        </motion.h2>

        <motion.p
          className="text-md md:text-lg text-black mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Whether you're launching a product, upgrading your stack, or exploring AI — Softwicks is ready to help you scale with confidence.
        </motion.p>

        <motion.a
          href="/contact"
          className="inline-block bg-indigo-700 text-white font-semibold px-6 py-3 rounded-md shadow-md hover:bg-indigo-100 transition"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Get Started Today
        </motion.a>
      </div>
    </section>
  );
};

export default ServiceCTA;

import { motion } from "framer-motion";

const values = [
  {
    title: "Innovation-First",
    description:
      "We embrace change, test bold ideas, and leverage the latest tech to build future-proof solutions.",
  },
  {
    title: "People-Driven",
    description:
      "We believe in people over process — empowering our team leads to better results for our clients.",
  },
  {
    title: "Quality Matters",
    description:
      "Clean code, scalable architecture, pixel-perfect UI, and thorough testing — it’s all in our DNA.",
  },
  {
    title: "Transparent Collaboration",
    description:
      "We keep communication open and honest. Clients are collaborators, not customers.",
  },
];

const TeamCultureSection: React.FC = () => {
  return (
    <section className="w-full bg-indigo-50 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-indigo-900"
        >
          A Culture Built on Innovation, Trust & Excellence
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl shadow p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-600">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamCultureSection;

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const values = [
  {
    title: "Innovation",
    description:
      "We embrace creativity and constantly seek out new ways to solve problems. We are driven by innovation, keeping up with the latest technologies and design trends to ensure that we deliver fresh, cutting-edge solutions.",
  },
  {
    title: "Integrity",
    description:
      " We believe in doing the right thing, even when no one is watching. Honesty, transparency, and trust are the foundation of every relationship we build, and we are committed to maintaining the highest ethical standards in everything we do.",
  },
  {
    title: "Quality",
    description:
      "We are dedicated to delivering high-quality work that exceeds expectations. From design to development, every product we create is meticulously crafted, tested, and optimized to ensure top-notch performance and user experience.",
  },
  {
    title: "Collaboration",
    description:
      "We believe in the power of teamwork. Whether it’s our internal team or working closely with our clients, we understand that the best results come from collaboration. We listen, share ideas, and work together to achieve the best possible outcome.",
  },
  {
    title: "User-Centric Focus",
    description:
      "Our approach revolves around understanding the user. We prioritize the needs, behaviors, and expectations of the end user, ensuring that the solutions we create provide exceptional experiences and add real value.",
  },
  {
    title: "Accountability",
    description:
      "We take full responsibility for the work we do. From initial concept to final launch, we are accountable for delivering on our promises and ensuring that our clients are satisfied with the results.",
  },
  {
    title: "Continuous Improvement",
    description:
      "We are committed to growth—both as a company and as individuals. By constantly learning, refining our skills, and embracing new challenges, we ensure that we’re always evolving to meet the ever-changing demands of the digital world.",
  },
];

const Values_Slider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % values.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full text-center p-8 isolate_container">
      <h2 className="subheading font-semibold text-orangetext">Our Values</h2>

      <div className="relative flex items-center justify-center h-48">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1 }}
            className="absolute w-full max-w-4xl mx-auto space-y-4 text-center"
          >
            <h3 className="content font-semibold text-darktext">{values[index].title}</h3>
            <p className="text-gray-700 content">{values[index].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Values_Slider;

import { motion } from "framer-motion";
import { Linkedin, Github } from "lucide-react";

const team = [
  {
    name: "Faizan Ahmed",
    role: "Web Tech Lead",
    image: "/team/faizan.jpg",
    linkedin: "https://linkedin.com/in/faizan-ahmed-1542482b3/",
    github: "https://github.com/faizanahmaddev",
  },
  {
    name: "Qasim Mushtaq",
    role: "Mobile App Lead",
    image: "/team/aqsa.jpg",
    linkedin: "#",
  },
  {
    name: "Usama Zahid",
    role: "UI/UX Designer",
    image: "/team/zain.jpg",
    github: "#",
  },
  {
    name: "M Fahad",
    role: "SQA & Test Automation",
    image: "/team/maria.jpg",
    linkedin: "#",
  },
];

const TeamGridSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
        >
          The Core Team Behind Softwicks
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 mx-auto rounded-full object-cover border-2 border-indigo-500 mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{member.role}</p>
              <div className="flex justify-center gap-3 mt-2 text-gray-600">
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 hover:text-blue-600 transition" />
                  </a>
                )}
                {member.github && (
                  <a href={member.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 hover:text-black transition" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamGridSection;

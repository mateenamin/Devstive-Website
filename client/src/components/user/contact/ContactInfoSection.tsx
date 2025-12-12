import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const ContactInfoSection: React.FC = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Fazal-e-Haq Road, Allama Iqbal Town, Lahore, 54000, Pakistan.",
      gradient: "from-[#26A6D8] to-blue-500"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+92 3214578978",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@devstive.com",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon–Sat: 11am – 8pm",
      gradient: "from-orange-500 to-red-500"
    },
  ];

  return (
    <section className="relative w-full pb-12 overflow-hidden paddingleft paddingright paddingbottom">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-300/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>

              {/* Icon */}
              <div className="relative mb-4">
                <div className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#26A6D8] transition-colors">
                {info.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                {info.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfoSection;
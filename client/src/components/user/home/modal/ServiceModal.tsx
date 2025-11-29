import { motion } from "framer-motion";
import type { Service } from "@/types/home/services/serviceTypes";
import { X, CheckCircle, Sparkles, ArrowRight } from "lucide-react";

type Props = {
  service: Service;
  onClose: () => void;
};

const ServiceModal = ({ service, onClose }: Props) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-indigo-900/50 via-indigo-800/50 to-blue-800 border/30 border-white/10 rounded-2xl p-6 w-full max-w-6xl h-[80%] max-h-screen text-white backdrop-blur-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-red-400 transition"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col lg:flex-row items-start gap-8 h-full">
          {/* Left Image */}
          <img
            src={service.image}
            alt={service.name}
            className="rounded-xl w-full lg:w-1/3 h-60 lg:h-full object-cover shadow-md"
          />

          {/* Right Content */}
          <div className="flex flex-col w-full lg:w-2/3 pr-2 overflow-y-auto h-full space-y-5 scrollbar-thin scrollbar-thumb-white/20">
            <h2 className="subheading  font-base text-white flex items-center gap-2">
              <Sparkles className="text-blue-400" size={28} />
              {service.name}
            </h2>

            {service.description && (
              <p className="text-white/80 font-light leading-relaxed content">
                {service.description}
              </p>
            )}

            {/* Grid for Features & Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {service.features?.length > 0 && (
                <div>
                  <h3 className="subheading2 font-base mb-2 text-blue-300">Features</h3>
                  <ul className="space-y-1 ">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 content font-light text-white/80 text-sm">
                        <CheckCircle className="text-white mt-1" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.benefits?.length > 0 && (
                <div>
                  <h3 className="subheading2 font-base mb-2 text-blue-300">Benefits</h3>
                  <ul className="space-y-1">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 content font-light text-white/80 text-sm">
                        <CheckCircle className="  mt-1" size={16} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Learn More Link */}
           {service.link && (
  <div className="mt-6 text-right w-full">
    <a
      href={service.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm font-medium transition-all duration-300 ease-in-out shadow-md hover:shadow-lg transform hover:scale-105"
    >
      Learn More
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
    </a>
  </div>
)}

          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ServiceModal;

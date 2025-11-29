import { useState } from "react"
import { motion } from "framer-motion"
import ServiceModal from "./modal/ServiceModal"
import type { Service } from "@/types/home/services/serviceTypes"
import { SERVICES } from "@/constant/user/home/services/serviceconstact"

// Lucide icons
import { Code, Palette, Monitor, Smartphone, Database, Rocket } from "lucide-react"

const ICONS = [Code, Palette, Monitor, Smartphone, Database, Rocket]

const ServiceCard = ({
  service,
  index,
  onClick,
}: {
  service: Service
  index: number
  onClick: () => void
}) => {
  const Icon = ICONS[index % ICONS.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
      onClick={onClick}
      className="group flex flex-col items-center text-center cursor-pointer 
                 rounded-2xl shadow-xl p-6 
                 bg-gradient-to-b from-indigo-200/30 via-blue-200/30 to-indigo-100/30 
                 backdrop-blur-sm border border-indigo-300/30 
                 hover:border-indigo-500/50 transition-transform duration-300 hover:-translate-y-2"
    >
      <div className="flex items-center justify-center w-20 h-20 rounded-full 
                      bg-gradient-to-r from-indigo-500 to-blue-500 text-white mb-4 shadow-lg">
        <Icon className="w-10 h-10" />
      </div>

      <h3 className="text-xl font-bold mb-2 
                     bg-gradient-to-r from-indigo-700 to-blue-600 
                     bg-clip-text text-transparent">
        {service.name}
      </h3>

      <p className="text-sm text-gray-700 dark:text-gray-300 opacity-80">
        {service.description}
      </p>
    </motion.div>
  )
}

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  return (
    <section className="w-full   flex flex-col items-center justify-start relative overflow-hidden isolate_bars">
      <h2 className="text-[40px] lg:text-[70px] font-extrabold tracking-tight 
                     bg-gradient-to-r from-indigo-400 via-blue-500 to-indigo-600 
                     text-transparent bg-clip-text text-center mb-16">
        Our Services
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full ">
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={index}
            service={service}
            index={index}
            onClick={() => setSelectedService(service)}
          />
        ))}
      </div>

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  )
}

export default ServicesSection

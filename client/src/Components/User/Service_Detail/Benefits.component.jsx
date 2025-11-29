"use client"

import { useRef } from "react"
import { motion } from "framer-motion"

const Benefits = () => {
  const containerRef = useRef(null)

  const benefitsList = [
    { title: "Tailored to Specific Needs" },
    { title: "Enhanced Efficiency" },
    { title: "Scalability" },
    { title: "Cost Savings" },
    { title: "Competitive Advantage" },
    { title: "Data Security" },
    { title: "Integration" },
    { title: "Maintenance and Support" },
  ]


  const colors = [
    "bg-gradient-to-br from-blue-500 to-blue-700",
    "bg-gradient-to-br from-purple-500 to-purple-700",
    "bg-gradient-to-br from-indigo-500 to-indigo-700",
    "bg-gradient-to-br from-cyan-500 to-cyan-700",
    "bg-gradient-to-br from-teal-500 to-teal-700",
    "bg-gradient-to-br from-blue-400 to-indigo-600",
    "bg-gradient-to-br from-indigo-400 to-purple-600",
    "bg-gradient-to-br from-cyan-400 to-blue-600",
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <section className="isolate_bars py-8 md:py-16 px-4 md:px-6" ref={containerRef}>
      <motion.h2
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-bluedark mb-8 md:mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Benefits
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {benefitsList.map((benefit, index) => (
          <motion.div
            key={index}
            className={`${colors[index % colors.length]} rounded-xl p-4 sm:p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl relative overflow-hidden group h-[120px] sm:h-[140px] md:h-[160px] flex items-center justify-center`}
            variants={item}
            whileHover={{
              scale: 1.05,
              rotate: Math.random() < 0.5 ? -1 : 1,
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Decorative elements */}
            <div className="absolute -right-8 -top-8 w-16 h-16 bg-white/10 rounded-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="absolute -left-4 -bottom-4 w-12 h-12 bg-white/10 rounded-full transition-transform duration-500 group-hover:scale-150 group-hover:rotate-45"></div>

            <div className="relative z-10 text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">{benefit.title}</h3>

              {/* Animated underline on hover */}
              <motion.div
                className="h-1 bg-white/40 rounded-full mt-2 md:mt-3 w-0 group-hover:w-full transition-all duration-300 mx-auto"
                initial={{ width: "0%" }}
                whileHover={{ width: "100%" }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Benefits

"use client"

import { motion,  } from "framer-motion"
import type {Variants} from "framer-motion"
import bars from "@/assets/home/bars.png"
import { CheckCircle } from "lucide-react"
import laptop from "@/assets/home/laptop.json"
import Lottie from "lottie-react"

const AboutSection: React.FC = () => {
  const services = [
    "Web Development",
    "App Development",
    "SEO & Digital Marketing",
    "Quality Assurance (QA)",
    "Custom Software",
    "AI Solutions",
    "UI/UX Design",
    "Content Writing",
  ]

  const containerVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.15 } },
  }

  const childVariant: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1 } }

  return (
    <motion.div
      className="child_container flex flex-col md:flex-row items-center justify-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariant}
    >
      {/* Left Section - Animation */}
      <motion.div className="relative w-full md:w-1/2 mb-8 md:mb-0 flex items-center justify-center" variants={childVariant}>
        <Lottie
          animationData={laptop}
          loop
          autoplay
          className="relative z-10 w-80 h-80 md:w-[400px] md:h-[400px]"
        />
      </motion.div>

      {/* Right Section - Content */}
      <motion.div className="w-full md:w-1/2" variants={childVariant}>
        <div className="flex flex-col">
          <motion.div className="flex text-center mb-4 items-center justify-start gap-4" variants={childVariant}>
            <img src={bars} alt="logo" className="h-2" />
            <p className="text-lg text-indigo-900 font-medium">ABOUT COMPANY</p>
          </motion.div>

          <motion.h2 className="subheading font-semibold mb-4 text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-800" variants={childVariant}>
            Driven to Deliver Seamless Web, App & AI Experiences
          </motion.h2>

          <motion.div className="flex flex-col gap-4 text-base text-gray-700" variants={childVariant}>
            <p>
              At <strong>Softwicks</strong>, we build smart, scalable, and user-centric software solutions. From web and mobile apps to AI-driven tools and custom systems — we turn ideas into impactful digital products.
            </p>
            <p>
              With a focus on quality, innovation, and performance, our team delivers end-to-end services including development, design, SEO, testing, and content.
            </p>
            <p>
              Whether you're starting up or scaling up, Softwicks is your trusted technology partner.
            </p>

            <motion.div className="grid grid-cols-2 gap-3 mt-2" variants={childVariant}>
              {services.map((service, index) => (
                <motion.div key={index} className="flex items-start gap-2 text-sm text-gray-700" variants={childVariant}>
                  <CheckCircle className="w-4 h-4 text-indigo-800 mt-[2px]" />
                  <span>{service}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AboutSection

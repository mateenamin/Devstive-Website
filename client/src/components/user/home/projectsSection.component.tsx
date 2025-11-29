import { motion } from "framer-motion"
import bars from "@/assets/home/bars.png"
import { CheckCircle } from "lucide-react"
import languages from "@/assets/home/languages.json"
import Lottie from "lottie-react"
import { easeOut } from "framer-motion"

const ProjectsSection: React.FC = () => {
  const technologies = [
    "React.js, Next.js, Vue.js",
    "TypeScript, Tailwind CSS, Bootstrap",
    "Blade, Livewire, HTML5, CSS3",
    "Node.js, Express.js, NestJS",
    "Laravel, PHP, Spring Boot",
    "Python, Django, FastAPI",
    "Java, Kotlin",
    "Flutter, React Native",
    "Android (Java/Kotlin), iOS (Swift)",
    "MySQL, PostgreSQL, SQLite",
    "MongoDB, Redis, Supabase",
    "AWS, Firebase, Vercel, Netlify",
    "Docker, GitHub Actions, CI/CD Pipelines",
    "OpenAI, LangChain, Machine Learning",
    "Image & Video Processing (OpenCV, FFmpeg)",
    "Figma, Adobe XD, Framer",
    "Jira, Git, GitHub, Bitbucket",
  ]

  const containerVariant = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut, staggerChildren: 0.08 } } }
  const childVariant = { hidden: { opacity: 0 }, visible: { opacity: 1 } }

  return (
    <motion.div className="child_bars flex flex-col-reverse md:flex-row items-center justify-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={containerVariant}>
      <motion.div className="w-full md:w-1/2" variants={childVariant}>
        <div className="flex flex-col">
          <motion.div className="flex text-center mb-4 items-center justify-start gap-4" variants={childVariant}>
            <img src={bars} alt="bars design" className="h-2" />
            <p className="text-lg text-indigo-900 font-medium">TECHNOLOGY STACK</p>
          </motion.div>

          <motion.h2 className="subheading font-semibold mb-4 text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-800" variants={childVariant}>
            Enterprise-Grade Solutions Built with Proven Technologies
          </motion.h2>

          <motion.div className="flex flex-col gap-4 text-base text-gray-700" variants={childVariant}>
            <p>At <strong>Softwicks</strong>, we engineer scalable, secure, and high-performing software solutions tailored to business needs. Our team leverages a wide spectrum of technologies to deliver enterprise-grade applications, AI-powered platforms, mobile solutions, and cloud-native systems.</p>
            <p>We follow industry best practices and modern software engineering standards to ensure maintainability, performance, and scalability at every stage of development.</p>

            <motion.div className="grid grid-cols-2 gap-3 mt-2" variants={childVariant}>
              {technologies.map((tech, index) => (
                <motion.div key={index} className="flex items-start gap-2 text-sm text-gray-700" variants={childVariant}>
                  <CheckCircle className="w-4 h-4 text-indigo-800 mt-[2px]" />
                  <span>{tech}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div className="w-full md:w-1/2 mb-8 md:mb-0 flex items-center justify-center" variants={childVariant}>
        <Lottie animationData={languages} loop autoplay className="w-90 h-90 md:w-[700px] md:h-[700px]" />
      </motion.div>
    </motion.div>
  )
}

export default ProjectsSection

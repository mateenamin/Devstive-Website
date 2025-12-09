import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Zap } from "lucide-react";

// Import all tech images
import Illustrator from "@/assets/about/Adobe Illustrator.png";
import Aws from "@/assets/about/AWS.png";
import Photoshop from "@/assets/about/Adobe Photoshop.png";
import Premiere from "@/assets/about/Adobe Premiere Pro.png";
import AfterEffects from "@/assets/about/After Effects.png";
import Arduino from "@/assets/about/Arduino.png";
import BitBucket from "@/assets/about/BitBucket.png";
import Canva from "@/assets/about/Canva.png";
import Dart from "@/assets/about/Dart.png";
import Docker from "@/assets/about/Docker.png";
import Express from "@/assets/about/Express.png";
import FastAPI from "@/assets/about/FastAPI.png";
import Figma from "@/assets/about/Figma.png";
import Firebase from "@/assets/about/Firebase.png";
import Flutter from "@/assets/about/Flutter.png";
import GitHub from "@/assets/about/GitHub.png";
import GitLab from "@/assets/about/GitLab.png";
import GoogleCloud from "@/assets/about/Google Cloud.png";
import GraphQL from "@/assets/about/GraphQL.png";
import JavaScript from "@/assets/about/JavaScript.png";
import Jenkins from "@/assets/about/Jenkins.png";
import Jira from "@/assets/about/Jira.png";
import Jupyter from "@/assets/about/Jupyter.png";
import Kaggle from "@/assets/about/Kaggle.png";
import Laravel from "@/assets/about/Laravel.png";
import MaterialUI from "@/assets/about/Material UI.png";
import MongoDB from "@/assets/about/MongoDB.png";
import MySQL from "@/assets/about/MySQL.png";
import MongooseJS from "@/assets/about/Mongoose.js.png";
import NGINX from "@/assets/about/NGINX.png";
import NextJS from "@/assets/about/Next.js.png";
import NodeJS from "@/assets/about/Node.js.png";
import OpenAPI from "@/assets/about/OpenAPI.png";
import Oracle from "@/assets/about/Oracle.png";
import PHP from "@/assets/about/PHP.png";
import PostgreSQL from "@/assets/about/PostgresSQL.png";
import Postman from "@/assets/about/Postman.png";
import Python from "@/assets/about/Python.png";
import ReactIcon from "@/assets/about/React.png";
import Redis from "@/assets/about/Redis.png";
import Redux from "@/assets/about/Redux.png";
import SQLite from "@/assets/about/SQLite.png";
import Tailwind from "@/assets/about/Tailwind CSS.png";
import TypeScript from "@/assets/about/TypeScript.png";
import ViteJS from "@/assets/about/Vite.js.png";
import Vite from "@/assets/about/Vite.png";

// Map all tech icons with names
const technologies = [
  { icon: Illustrator, name: "Adobe Illustrator" },
  { icon: Aws, name: "AWS" },
  { icon: Photoshop, name: "Adobe Photoshop" },
  { icon: Premiere, name: "Adobe Premiere Pro" },
  { icon: AfterEffects, name: "After Effects" },
  { icon: Arduino, name: "Arduino" },
  { icon: BitBucket, name: "BitBucket" },
  { icon: Canva, name: "Canva" },
  { icon: Dart, name: "Dart" },
  { icon: Docker, name: "Docker" },
  { icon: Express, name: "Express" },
  { icon: FastAPI, name: "FastAPI" },
  { icon: Figma, name: "Figma" },
  { icon: Firebase, name: "Firebase" },
  { icon: Flutter, name: "Flutter" },
  { icon: GitHub, name: "GitHub" },
  { icon: GitLab, name: "GitLab" },
  { icon: GoogleCloud, name: "Google Cloud" },
  { icon: GraphQL, name: "GraphQL" },
  { icon: JavaScript, name: "JavaScript" },
  { icon: Jenkins, name: "Jenkins" },
  { icon: Jira, name: "Jira" },
  { icon: Jupyter, name: "Jupyter" },
  { icon: Kaggle, name: "Kaggle" },
  { icon: Laravel, name: "Laravel" },
  { icon: MaterialUI, name: "Material UI" },
  { icon: MongoDB, name: "MongoDB" },
  { icon: MySQL, name: "MySQL" },
  { icon: MongooseJS, name: "Mongoose.js" },
  { icon: NGINX, name: "NGINX" },
  { icon: NextJS, name: "Next.js" },
  { icon: NodeJS, name: "Node.js" },
  { icon: OpenAPI, name: "OpenAPI" },
  { icon: Oracle, name: "Oracle" },
  { icon: PHP, name: "PHP" },
  { icon: PostgreSQL, name: "PostgreSQL" },
  { icon: Postman, name: "Postman" },
  { icon: Python, name: "Python" },
  { icon: ReactIcon, name: "React" },
  { icon: Redis, name: "Redis" },
  { icon: Redux, name: "Redux" },
  { icon: SQLite, name: "SQLite" },
  { icon: Tailwind, name: "Tailwind CSS" },
  { icon: TypeScript, name: "TypeScript" },
  { icon: ViteJS, name: "Vite.js" },
  { icon: Vite, name: "Vite" }
];

type Tech = { icon: string; name: string };

// Split tech into rows for horizontal scrolling
const chunkArray = (arr: Tech[], chunks: number) => {
  const result = [];
  const chunkSize = Math.ceil(arr.length / chunks);
  for (let i = 0; i < chunks; i++) {
    result.push(arr.slice(i * chunkSize, (i + 1) * chunkSize));
  }
  return result;
};

const TechnologiesUsedSection: React.FC = () => {
  const rows = chunkArray(technologies, 4); // 4 scrolling rows for variety

  return (
    <section className="relative w-full bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden py-20 px-6 md:px-12">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="mx-auto text-center mb-16 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
        >
          <Zap className="w-5 h-5 text-[#26A6D8]" />
          <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">OUR TECH STACK</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl lg:text-6xl font-extrabold mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
            Technologies
          </span>{" "}
          <span className="text-slate-900">We Master</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-600 text-lg max-w-3xl mx-auto"
        >
          We leverage the latest tools and frameworks to build innovative, scalable, and reliable solutions
        </motion.p>
      </div>

      <TooltipProvider>
        <div className="space-y-10 relative z-10">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="w-full overflow-hidden">
              <motion.div
                className="flex gap-12 justify-center"
                animate={{ x: rowIndex % 2 === 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
                transition={{ repeat: Infinity, duration: 40 + rowIndex * 5, ease: "linear" }}
              >
                {[...row, ...row].map((tech, i) => (
                  <Tooltip key={i}>
                    <TooltipTrigger asChild>
                      <div className="flex flex-col items-center justify-center min-w-[100px] cursor-pointer group">
                        <div className="w-20 h-20 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30 group-hover:scale-110">
                          <img src={tech.icon} alt={tech.name} className="w-12 h-12 object-contain" />
                        </div>
                        <span className="mt-3 text-sm font-medium text-slate-700 group-hover:text-[#26A6D8] transition-colors">
                          {tech.name}
                        </span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <span className="font-semibold">{tech.name}</span>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </TooltipProvider>
    </section>
  );
};

export default TechnologiesUsedSection;
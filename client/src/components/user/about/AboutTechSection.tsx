import React from "react";
import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Unique imports for all tech images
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

// Map tech icons with their names for tooltip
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

// Split array into 3 rows
const chunkArray = (arr: Tech[], chunks: number) => {
  const result = [];
  const chunkSize = Math.ceil(arr.length / chunks);
  for (let i = 0; i < chunks; i++) {
    result.push(arr.slice(i * chunkSize, (i + 1) * chunkSize));
  }
  return result;
};

const AboutTechSection: React.FC = () => {
  const rows = chunkArray(technologies, 3);

  return (
    <section className="w-full  py-20 px-6 md:px-12 overflow-hidden">
      <div className="mx-auto text-center mb-12">
       
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="subheading font-semibold mb-8"
        > 
        <span className="text-indigo-600">Tools & </span>Technologies We Use
        </motion.h2>
        <motion.p
          className="text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Our team combines experience with modern stacks to build scalable, secure, and intuitive digital solutions across industries.
        </motion.p>
      </div>

      <TooltipProvider>
        <div className="space-y-6">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="w-full overflow-hidden">
              <motion.div
                className="flex gap-10"
                animate={{ x: rowIndex % 2 === 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
                transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
              >
                {[...row, ...row].map((tech, i) => (
                  <Tooltip key={i}>
                    <TooltipTrigger asChild>
                      <div className="flex flex-col items-center justify-center min-w-[80px] cursor-pointer">
                        <img src={tech.icon} alt={tech.name} className="w-14 h-14 object-contain mb-2" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>{tech.name}</TooltipContent>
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

export default AboutTechSection;

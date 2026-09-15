import React from "react";
import { motion } from "framer-motion";
import { projects } from "../assets/assets";
import ProjectCard from "./ProjectCard";
import { FaArrowRight } from "react-icons/fa";

const Projects = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="projects"
      className="py-16 sm:py-20 lg:py-24 bg-dark-200"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            My{" "}
            <span className="text-purple">Projects</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            A selection of my recent work and projects built using modern
            web technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="flex justify-center mt-10 sm:mt-12">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 border border-purple rounded-lg text-sm sm:text-base font-medium text-white hover:bg-purple/20 hover:-translate-y-1 transition-all duration-300"
          >
            <span>View All Projects</span>
            <FaArrowRight className="text-sm" />
          </a>
        </div>

      </div>
    </motion.section>
  );
};

export default Projects;


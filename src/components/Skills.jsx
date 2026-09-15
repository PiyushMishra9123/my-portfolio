import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";

const Skills = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="skills"
      className="py-16 sm:py-20 lg:py-24 bg-dark-100"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            My{" "}
            <span className="text-purple">Skills</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Technologies I work with to bring ideas to life.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-dark-300 rounded-2xl p-5 sm:p-6 border border-white/5 hover:border-purple/40 transition-all duration-300"
            >

              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">

                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-purple/10 flex items-center justify-center group-hover:bg-purple transition-all duration-300">
                  <skill.icon className="w-7 h-7 sm:w-8 sm:h-8 text-purple group-hover:text-white transition duration-300" />
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  {skill.title}
                </h3>

              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm sm:text-base leading-6 mb-5">
                {skill.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-dark-400 border border-white/5 rounded-full text-xs sm:text-sm text-gray-300 hover:text-purple hover:border-purple/40 transition duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </motion.section>
  );
};

export default Skills;


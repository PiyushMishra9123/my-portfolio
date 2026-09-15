import React from "react";
import { motion } from "framer-motion";
import { workData } from "../assets/assets";

const Work = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="experience"
      className="py-16 sm:py-20 lg:py-24 bg-dark-100"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Work
            <span className="text-purple"> Experience</span>
          </h2>

          <p className="text-center text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            My professional journey so far.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">

            {/* Timeline Line */}
            <div className="absolute left-[9px] sm:left-[11px] top-0 bottom-0 w-[2px] bg-purple/40"></div>

            <div className="space-y-8 sm:space-y-10 lg:space-y-12">

              {workData.map((data, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative pl-8 sm:pl-12"
                >

                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-purple border-4 border-dark-100 shadow-lg shadow-purple/30"></div>

                  {/* Experience Card */}
                  <div className="bg-dark-300 border border-white/5 rounded-2xl p-5 sm:p-6 lg:p-7 hover:border-purple/40 hover:-translate-y-1 transition-all duration-300">

                    {/* Role + Duration */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">

                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white">
                        {data.role}
                      </h3>

                      <span className="self-start px-3 py-1.5 bg-purple/10 border border-purple/20 text-purple rounded-full text-xs sm:text-sm whitespace-nowrap">
                        {data.duration}
                      </span>

                    </div>

                    {/* Company */}
                    <p className="text-purple/90 text-sm sm:text-base font-medium mb-3">
                      {data.company}
                    </p>

                    {/* Description */}
                    <p className="text-gray-400 text-sm sm:text-base leading-6 sm:leading-7">
                      {data.description}
                    </p>

                  </div>
                </motion.div>
              ))}

            </div>
          </div>
        </div>

      </div>
    </motion.section>
  );
};

export default Work;


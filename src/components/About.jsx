import React from "react";
import { motion } from "framer-motion";
import { assets, aboutInfo } from "../assets/assets";

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-dark-200"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            About <span className="text-purple">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Get to know more about my background, skills, and passion for
            building modern web applications.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full flex justify-center"
          >
            <div className="relative w-full max-w-md lg:max-w-lg group">
              
              {/* Glow */}
              <div className="absolute -inset-1 bg-purple/30 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-500"></div>

              {/* Image */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-dark-300">
                <motion.img
                  src={assets.profileImg}
                  alt="Piyush Mishra"
                  className="w-full h-[350px] sm:h-[420px] lg:h-[500px] object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full"
          >
            <div>
              <span className="text-purple text-sm font-semibold uppercase tracking-widest">
                My Journey
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-6">
                Turning Ideas Into{" "}
                <span className="text-purple">Web Experiences</span>
              </h3>

              <p className="text-gray-300 text-sm sm:text-base leading-7 mb-5">
                I’m a Full Stack Developer with a strong foundation in
                building modern, responsive, and user-friendly web
                applications. I started my journey with HTML, CSS, and
                JavaScript and gradually expanded my skills into modern
                frontend and backend development.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-7 mb-8">
                I enjoy working with technologies like React, Angular,
                Tailwind CSS, Node.js, and Express.js. I focus on writing
                clean code, creating responsive interfaces, developing REST
                APIs, and continuously improving my development skills through
                practical projects.
              </p>

              {/* About Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {aboutInfo.map((data, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="group bg-dark-300/80 border border-white/5 rounded-2xl p-5 sm:p-6 hover:border-purple/40 transition-all duration-300"
                  >
                    {/* Icon */}
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple/10 text-purple text-2xl mb-4 group-hover:bg-purple group-hover:text-white transition-all duration-300">
                      <data.icon />
                    </div>

                    {/* Title */}
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {data.title}
                    </h4>

                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-6">
                      {data.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;
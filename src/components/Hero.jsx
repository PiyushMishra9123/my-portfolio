import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 text-center md:text-left"
          >
            <p className="text-purple text-sm sm:text-base font-medium mb-3">
              Welcome to my portfolio
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-4 text-white">
              Hi, I'm{" "}
              <span className="text-purple">
                Piyush Mishra
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl lg:text-4xl font-semibold mb-5 sm:mb-6 text-white typewriter">
              Full Stack Developer
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-7 max-w-xl mx-auto md:mx-0 mb-7 sm:mb-8">
              I create modern, responsive, and user-friendly web applications
              using modern technologies and innovative designs.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3 bg-purple text-white rounded-lg font-medium text-center hover:bg-purple-700 hover:-translate-y-1 transition-all duration-300"
              >
                View Work
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-6 py-3 border border-purple text-white rounded-lg font-medium text-center hover:bg-purple/20 hover:-translate-y-1 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Right Side Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 flex justify-center"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80">

              {/* Glow */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-full bg-gradient-to-r from-purple to-blue opacity-60 blur-xl"></div>

              {/* Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple to-blue p-1">
                <div className="w-full h-full rounded-full bg-[#1a1a1a] p-1">
                  <motion.img
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                    }}
                    className="w-full h-full rounded-full object-cover"
                    src={assets.profileImg}
                    alt="Piyush Mishra"
                  />
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default Hero;


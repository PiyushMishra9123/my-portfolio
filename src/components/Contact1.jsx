import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { useForm } from "@formspree/react";

const Contact = () => {
  const [state, handleSubmit] = useForm("mdkwznje");
  const formRef = useRef();

  useEffect(() => {
    if (state.succeeded && formRef.current) {
      formRef.current.reset();
    }
  }, [state.succeeded]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-dark-200"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Get In
            <span className="text-purple"> Touch</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full"
          >
            <div className="bg-dark-300/70 border border-white/5 rounded-2xl p-5 sm:p-7 lg:p-8">

              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
                Send Me a Message
              </h3>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm sm:text-base text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full bg-dark-200 border border-dark-400 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-purple focus:ring-1 focus:ring-purple transition duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm sm:text-base text-gray-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full bg-dark-200 border border-dark-400 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-purple focus:ring-1 focus:ring-purple transition duration-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 text-sm sm:text-base text-gray-300"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Write your message..."
                    className="w-full min-h-[140px] sm:min-h-[160px] bg-dark-200 border border-dark-400 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none resize-none focus:border-purple focus:ring-1 focus:ring-purple transition duration-300"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full px-6 py-3.5 bg-purple text-white rounded-xl font-medium hover:bg-purple-700 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                </button>

                {/* Success */}
                {state.succeeded && (
                  <p className="text-green-500 text-sm text-center">
                    Thanks for your message! I'll get back to you soon.
                  </p>
                )}

                {/* Error */}
                {state.errors && (
                  <p className="text-red-500 text-sm text-center">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full"
          >
            <div className="h-full flex flex-col justify-center">

              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-7">
                Let's Connect
              </h3>

              {/* Location */}
              <div className="flex items-start gap-4 mb-7">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-purple/10 text-purple flex items-center justify-center text-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-white mb-1">
                    Location
                  </h4>
                  <p className="text-gray-400 text-sm sm:text-base">
                    Greater Noida, India
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 mb-7">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-purple/10 text-purple flex items-center justify-center text-xl">
                  <FaEnvelope />
                </div>

                <div className="min-w-0">
                  <h4 className="text-base sm:text-lg font-semibold text-white mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:pmishra70039@gmail.com"
                    className="text-gray-400 text-sm sm:text-base break-all hover:text-purple transition"
                  >
                    pmishra70039@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 mb-8">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-purple/10 text-purple flex items-center justify-center text-xl">
                  <FaPhone />
                </div>

                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-white mb-1">
                    Phone
                  </h4>

                  <a
                    href="tel:+919123354925"
                    className="text-gray-400 text-sm sm:text-base hover:text-purple transition"
                  >
                    +91 9123354925
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-white mb-4">
                  Follow Me
                </h4>

                <div className="flex flex-wrap gap-3">

                  <a
                    href="https://github.com/PiyushMishra9123"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-xl bg-dark-300 flex items-center justify-center text-gray-300 text-lg hover:bg-purple hover:text-white hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/piyush-mishra-284585297/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-xl bg-dark-300 flex items-center justify-center text-gray-300 text-lg hover:bg-purple hover:text-white hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaLinkedin />
                  </a>

                  <a
                    href="https://www.instagram.com/piyush_mishra___1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-xl bg-dark-300 flex items-center justify-center text-gray-300 text-lg hover:bg-purple hover:text-white hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="https://www.facebook.com/share/19awhvP6XM/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-11 h-11 rounded-xl bg-dark-300 flex items-center justify-center text-gray-300 text-lg hover:bg-purple hover:text-white hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaFacebook />
                  </a>

                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
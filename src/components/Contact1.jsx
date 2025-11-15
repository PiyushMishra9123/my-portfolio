//import React from "react";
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
import React, { useRef, useEffect } from "react";
const Contact = () => {
  const [state, handleSubmit] = useForm("mdkwznje");
  const formRef = useRef();

useEffect(() => {
  if (state.succeeded && formRef.current) {
    formRef.current.reset();
  }
}, [state.succeeded]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="contact"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In
          <span className="text-purple"> Touch</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Have a project in mind or want to collaborate? Let's talk!
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col">
                <label htmlFor="name" className="mb-2 block text-gray-300">
                  Your Name
                </label>
                <input
                  name="name"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none "
                  type="text"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="mb-2 block text-gray-300">
                  Email Address
                </label>
                <input
                  name="name"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none "
                  type="Email"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="message" className="mb-2 block text-gray-300">
                  Your Message
                </label>
                <textarea
                  name="message"
                  className="w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none "
                  type="text"
                />
              </div>
              <button
                type="submit"
                disabled={state.submitting}
                className="w-full px-6 py-3 bg-purple rounded-lg font-medium
             hover:bg-purple-700 transition duration-300 cursor-pointer"
              >
                Send
              </button>
              {state.succeeded && <p className="text-green-500">Thanks for your message!</p>}
            </form>
          </div>
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Greater Noida</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-400">pmishra70039@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">+91-9123354925</p>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/PiyushMishra9123"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white-700 hover:bg-purple hover:text-white transition duration-300"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/piyush-mishra-284585297?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-300 hover:bg-purple hover:text-white transition duration-300"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://www.instagram.com/piyush_mishra___1?igsh=MWg3bGZlanoxZGZxeA=="
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-red-700 hover:bg-purple hover:text-white transition duration-300"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.facebook.com/share/19awhvP6XM/"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-700 hover:bg-purple hover:text-white transition duration-300"
                >
                  <FaFacebook />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;

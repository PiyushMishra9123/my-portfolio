import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dark-100/90 backdrop-blur-md border-b border-white/5 shadow-lg">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Navbar Main */}
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center text-2xl sm:text-3xl font-bold text-white"
          >
            Piyush
            <span className="text-purple ml-1">Mishra</span>

            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple rounded-full ml-2 mt-5"></span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-7 lg:space-x-10">
            
            <a
              href="#home"
              className="relative text-white/80 hover:text-purple transition duration-300 group"
            >
              Home
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a
              href="#about"
              className="relative text-white/80 hover:text-purple transition duration-300 group"
            >
              About
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a
              href="#skills"
              className="relative text-white/80 hover:text-purple transition duration-300 group"
            >
              Skills
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a
              href="#projects"
              className="relative text-white/80 hover:text-purple transition duration-300 group"
            >
              Projects
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a
              href="#contact"
              className="relative text-white/80 hover:text-purple transition duration-300 group"
            >
              Contact
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden text-white text-2xl p-2 hover:text-purple transition duration-300"
            aria-label="Toggle navigation menu"
          >
            {showMenu ? <FaXmark /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            showMenu
              ? "max-h-96 opacity-100 pb-6"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-dark-300/95 border border-white/5 rounded-2xl p-4 space-y-1">

            <a
              href="#home"
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-purple hover:bg-dark-200 transition duration-300"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-purple hover:bg-dark-200 transition duration-300"
            >
              About
            </a>

            <a
              href="#skills"
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-purple hover:bg-dark-200 transition duration-300"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-purple hover:bg-dark-200 transition duration-300"
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-purple hover:bg-dark-200 transition duration-300"
            >
              Contact
            </a>

          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;


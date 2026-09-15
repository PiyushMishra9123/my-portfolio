import React from "react";
const Footer = () => {
  return (
    <footer className="bg-dark-300 border-t border-white/5">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-8">
        <div className="text-center">
          <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">
            © 2025{" "}
            <span className="text-purple font-semibold">
              Piyush Mishra
            </span>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


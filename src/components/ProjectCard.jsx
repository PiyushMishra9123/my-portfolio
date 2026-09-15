import React from "react";

const ProjectCard = ({
  title,
  description,
  image,
  tech = [],
  demo,
  code,
}) => {
  return (
    <div className="group bg-dark-300 rounded-2xl overflow-hidden border border-white/5 hover:border-purple/40 hover:-translate-y-2 transition-all duration-300 shadow-lg">

      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 sm:h-56 lg:h-60 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300"></div>
      </div>

      {/* Project Content */}
      <div className="p-5 sm:p-6">

        {/* Title */}
        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base leading-6 mb-5 line-clamp-3">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item, index) => (
            <span
              key={index}
              className="bg-dark-400 text-gray-300 px-3 py-1.5 rounded-full text-xs sm:text-sm border border-white/5 hover:border-purple/40 hover:text-purple transition duration-300"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">

          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 text-center px-4 py-2.5 bg-purple text-white rounded-lg font-medium text-sm sm:text-base hover:bg-purple-700 hover:-translate-y-0.5 transition-all duration-300"
          >
            View Demo
          </a>

          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 text-center px-4 py-2.5 border border-purple text-white rounded-lg font-medium text-sm sm:text-base hover:bg-purple/20 hover:-translate-y-0.5 transition-all duration-300"
          >
            View Code
          </a>

        </div>
      </div>
    </div>
  );
};

export default ProjectCard;


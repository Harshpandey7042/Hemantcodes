import React, { useState } from 'react';
import { FaBriefcase, FaCode, FaExternalLinkAlt, FaLaptopCode } from "react-icons/fa";

const Experience = () => {
  const [selectedExp, setSelectedExp] = useState(null);

  const experiences = [
    {
      type: "work",
      title: "Software Developer",
      company: "Infotech Company",
      duration: "9 months",
      description: "Led frontend development initiatives and collaborated with cross-functional teams to deliver high-quality web applications. Implemented responsive designs and optimized application performance.",
      achievements: [
        "Reduced page load time by 40% through code optimization",
        "Developed 5+ key features that improved user engagement",
        "Collaborated with UI/UX team for better user experience",
        "Participated in daily scrums and sprint planning"
      ],
      skills: ["React.js", "JavaScript", "Node.js", "MongoDB", "REST APIs"],
      icon: <FaBriefcase className="text-4xl text-teal-400" />,
      color: "teal",
      gradient: "from-teal-400 to-cyan-300",
    },
    {
      type: "project",
      title: "E-commerce Platform",
      duration: "3 months",
      description: "Built a full-stack e-commerce platform with modern features and seamless user experience.",
      features: [
        "User authentication & authorization",
        "Product catalog with search & filters",
        "Shopping cart & wishlist functionality",
        "Secure payment integration",
        "Order tracking system"
      ],
      skills: ["React", "Node.js", "MongoDB", "Redux", "JWT"],
      icon: <FaLaptopCode className="text-4xl text-pink-400" />,
      color: "pink",
      gradient: "from-pink-400 to-rose-300",
    },
    {
      type: "freelance",
      title: "Freelance Developer",
      duration: "4 months",
      description: "Delivered multiple web solutions for diverse clients, focusing on responsive design and performance.",
      projects: [
        { name: "Restaurant Website", tech: "React, Tailwind" },
        { name: "Portfolio Site", tech: "node.js, GSAP" },
        { name: "Blog Platform", tech: "MERN Stack" }
      ],
      skills: ["React", "node.js", "Tailwind CSS", "MongoDB"],
      icon: <FaCode className="text-4xl text-amber-400" />,
      color: "amber",
      gradient: "from-amber-400 to-yellow-300",
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 md:mb-16 text-center bg-gradient-to-r from-teal-300 via-pink-300 to-amber-300 bg-clip-text text-transparent">
          Professional Journey
        </h2>

        <div className="relative">
          {/* Timeline line - Hidden on mobile, visible on md screens */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-teal-400 via-pink-400 to-amber-400 rounded-full opacity-30" />

          {/* Mobile timeline line */}
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-400 via-pink-400 to-amber-400 rounded-full opacity-30" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`mb-8 md:mb-16 flex items-center 
                ${index % 2 === 0 ? "md:flex-row-reverse" : ""} 
                flex-row
              `}
            >
              {/* Mobile timeline dot */}
              <div className="md:hidden absolute left-8 transform -translate-x-1/2 mt-6">
                <div className={`
                  w-4 h-4 rounded-full 
                  bg-gradient-to-r ${exp.gradient}
                  border-4 border-slate-900
                  shadow-lg shadow-${exp.color}-400/20
                `} />
              </div>

              {/* Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-8" : "md:pr-8"} pl-16 md:pl-0`}>
                <div 
                  className={`
                    bg-slate-800/80 backdrop-blur-sm p-4 md:p-6 rounded-xl 
                    border border-${exp.color}-400/30
                    hover:border-${exp.color}-400 
                    transform transition-all duration-500 
                    hover:scale-[1.02] md:hover:scale-105 hover:-translate-y-1
                    cursor-pointer
                    group
                    hover:bg-gradient-to-br hover:from-slate-800 hover:to-slate-800/95
                    shadow-lg shadow-${exp.color}-900/10
                  `}
                  onClick={() => setSelectedExp(exp)}
                >
                  <div className="flex items-center mb-4">
                    <div className={`p-2 md:p-3 rounded-lg bg-gradient-to-br ${exp.gradient} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300`}>
                      {exp.icon}
                    </div>
                    <div className="ml-3 md:ml-4">
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-${exp.color}-300 transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className={`text-sm md:text-base text-${exp.color}-400`}>{exp.duration}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 mb-4 text-sm md:text-base line-clamp-3">{exp.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className={`
                          px-2 md:px-3 py-1 rounded-full text-xs md:text-sm
                          bg-gradient-to-r ${exp.gradient} bg-opacity-10
                          text-${exp.color}-300
                          border border-${exp.color}-400/20
                          group-hover:border-${exp.color}-400/40
                          transition-all duration-300
                        `}
                      >
                        {skill}
                      </span>
                    ))}
                    {exp.skills.length > 3 && (
                      <span className="text-slate-400 text-xs md:text-sm">+{exp.skills.length - 3} more</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Desktop timeline dot */}
              <div className="hidden md:flex w-1/2 justify-center relative">
                <div className={`
                  w-6 h-6 rounded-full 
                  bg-gradient-to-r ${exp.gradient}
                  border-4 border-slate-900
                  shadow-lg shadow-${exp.color}-400/20
                `} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive Modal */}
      {selectedExp && (
        <div 
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 md:p-8 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center mb-6">
              <div className={`p-2 md:p-3 rounded-lg bg-gradient-to-br ${selectedExp.gradient} bg-opacity-10`}>
                {selectedExp.icon}
              </div>
              <div className="ml-3 md:ml-4">
                <h3 className="text-xl md:text-2xl font-bold text-white">{selectedExp.title}</h3>
                {selectedExp.company && (
                  <p className="text-sm md:text-base text-slate-400">{selectedExp.company}</p>
                )}
                <p className={`text-sm md:text-base text-${selectedExp.color}-400`}>{selectedExp.duration}</p>
              </div>
            </div>

            <p className="text-sm md:text-base text-slate-300 mb-6">{selectedExp.description}</p>

            {selectedExp.achievements && (
              <div className="mb-6">
                <h4 className="text-base md:text-lg font-semibold text-white mb-3">Key Achievements</h4>
                <ul className="space-y-2">
                  {selectedExp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base text-slate-300">
                      <span className={`text-${selectedExp.color}-400 mr-2`}>▹</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedExp.features && (
              <div className="mb-6">
                <h4 className="text-base md:text-lg font-semibold text-white mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {selectedExp.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base text-slate-300">
                      <span className={`text-${selectedExp.color}-400 mr-2`}>▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedExp.projects && (
              <div className="mb-6">
                <h4 className="text-base md:text-lg font-semibold text-white mb-3">Projects</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedExp.projects.map((project, idx) => (
                    <div key={idx} className={`bg-gradient-to-br ${selectedExp.gradient} bg-opacity-5 p-3 rounded-lg border border-${selectedExp.color}-400/20`}>
                      <p className="font-medium text-white text-sm md:text-base">{project.name}</p>
                      <p className="text-xs md:text-sm text-slate-400">{project.tech}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-slate-700">
              <h4 className="text-base md:text-lg font-semibold text-white mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedExp.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`
                      px-2 md:px-3 py-1 rounded-full text-xs md:text-sm
                      bg-gradient-to-r ${selectedExp.gradient} bg-opacity-10
                      text-${selectedExp.color}-300
                      border border-${selectedExp.color}-400/30
                    `}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
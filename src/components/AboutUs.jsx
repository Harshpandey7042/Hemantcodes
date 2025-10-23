import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { User, Code, Briefcase, Mail, ChevronRight, Award } from 'lucide-react';

const AboutUs = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [visibleSection, setVisibleSection] = useState('bio');
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ opacity: 1, y: 0 });
  }, [controls]);

  const skills = [
    { name: "HTML", level: 90, color: "emerald" },
    { name: "CSS", level: 85, color: "emerald" },
    { name: "JavaScript", level: 80, color: "emerald" },
    { name: "React", level: 75, color: "emerald" },
    { name: "Node.js", level: 70, color: "emerald" },
  ];

  const tabs = [
    { id: 'bio', label: 'Biography', icon: <User size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Code size={18} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> }
  ];

  return (
    <section id="about" className="bg-gradient-to-br from-gray-950 via-gray-900 to-slate-800 py-20 px-4 relative overflow-hidden">
      {/* Subtle geometric background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        
        {/* Floating elements */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-emerald-900/20 rounded-full"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [20, -20, 20],
              y: [20, -20, 20],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-emerald-900/30 text-emerald-400 rounded-full text-sm font-medium mb-4"
          >
            <span className="flex items-center gap-1">
              <User size={14} />
              About Me
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Know Me Better</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Discover my journey, skills, and what drives me to create exceptional digital experiences.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Profile Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-full md:w-2/5 relative"
          >
            <div 
              className="relative overflow-hidden rounded-2xl border border-emerald-500/30 shadow-2xl shadow-emerald-900/20 transition-all duration-500"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="aspect-square relative">
                <img
                  src="/images/dp.png"
                  alt="Hemant Pandey"
                  className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-emerald-900/70 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
                
                {isHovered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  >
                    <p className="font-medium text-lg mb-2">Hemant Pandey</p>
                    <p className="text-emerald-300">Full Stack Developer</p>
                  </motion.div>
                )}
              </div>
            </div>
            
            {/* Experience badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-gray-800 text-white p-4 rounded-2xl shadow-lg border border-emerald-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">2+</div>
                  <div className="text-sm text-gray-400">Years</div>
                  <div className="text-sm text-gray-400">Experience</div>
                </div>
                <div className="h-12 w-px bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">10+</div>
                  <div className="text-sm text-gray-400">Projects</div>
                  <div className="text-sm text-gray-400">Completed</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-full md:w-3/5 space-y-6"
          >
            {/* Tabs */}
            <div className="flex mb-8 p-1 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-white/5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setVisibleSection(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    visibleSection === tab.id 
                      ? 'bg-emerald-900/70 text-emerald-300 shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Bio Content */}
            <div className={`space-y-5 ${visibleSection === 'bio' ? 'block' : 'hidden'}`}>
              <p className="text-gray-300 text-lg">
                <span className="text-emerald-400 font-semibold">Hello there!</span> I'm Hemant, a passionate web developer with a creative mindset and a drive for crafting exceptional digital experiences.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                I specialize in creating engaging and user-friendly web applications using modern technologies like React.js, Node.js, and cutting-edge UI frameworks. My approach combines technical excellence with an eye for design to deliver solutions that not only function flawlessly but also look impressive.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                My goal is to create digital solutions that not only meet but exceed client expectations. I believe in writing clean, maintainable code that can scale with your business needs. When I'm not coding, I enjoy exploring new technologies and contributing to open-source projects.
              </p>
              
              <div className="pt-2">
                <p className="text-gray-300 font-medium flex items-center">
                  <ChevronRight size={16} className="text-emerald-400 mr-1" />
                  Let's connect and work together to build something amazing!
                </p>
              </div>
            </div>

            {/* Skills Content */}
            <div className={`${visibleSection === 'skills' ? 'block' : 'hidden'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="bg-gray-800/70 p-4 rounded-lg border border-white/5 hover:border-emerald-500/30 transition-colors duration-300"
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-emerald-400">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className={`h-full bg-emerald-500 rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Additional skills */}
              <div className="mt-6">
                <h3 className="text-white font-medium mb-3">Other Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {["Git", "MongoDB", "TypeScript", "Tailwind CSS", "Next.js", "GraphQL"].map((tool) => (
                    <span key={tool} className="px-3 py-1.5 bg-emerald-900/30 text-emerald-300 rounded-lg text-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience Content */}
            <div className={`space-y-6 ${visibleSection === 'experience' ? 'block' : 'hidden'}`}>
              {[
                {
                  period: "2022 - Present",
                  role: "Frontend Developer",
                  company: "Tech Solutions Inc.",
                  description: "Leading UI development for multiple client projects using React and modern frameworks."
                },
                {
                  period: "2020 - 2022",
                  role: "Web Developer",
                  company: "Digital Creations",
                  description: "Worked on responsive websites and e-commerce platforms for small businesses."
                },
                {
                  period: "2019 - 2020",
                  role: "Freelance Developer",
                  company: "Self Employed",
                  description: "Collaborated with clients to build custom websites and web applications."
                }
              ].map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="relative pl-6 border-l-2 border-emerald-700"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-600 border-2 border-gray-900"></div>
                  <span className="inline-block px-3 py-1 bg-emerald-900/30 text-emerald-300 rounded-full text-xs mb-2">
                    {job.period}
                  </span>
                  <h3 className="text-white text-lg font-medium">{job.role}</h3>
                  <p className="text-emerald-400 mb-1">{job.company}</p>
                  <p className="text-gray-400">{job.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
           {/* Action Buttons */}
<div className="flex flex-wrap gap-4 mt-8">
  {/* Contact Me Button */}
  <motion.a 
    href="tel:+917011677112"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors duration-300 flex items-center gap-2 shadow-lg shadow-emerald-900/30"
  >
    <Mail size={18} />
    Contact Me
  </motion.a>

  {/* View Resume Button */}
  <motion.a
    href="/Hemant Resume.pdf" // Make sure you place your PDF file in the public folder with this name
    download
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="px-8 py-3 bg-gray-800 text-white rounded-lg border border-emerald-500/30 hover:bg-gray-700 transition-colors duration-300 flex items-center gap-2"
  >
    <Award size={18} />
    View Resume
  </motion.a>
</div>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutUs;
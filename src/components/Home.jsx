import React, { useState, useEffect } from "react";
import { TypeAnimation } from 'react-type-animation';
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'; // Updated imports
const resume = "/public/resume.pdf";  // Update this path to your resume file



const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-600 to-purple-700 p-4 relative overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full opacity-10 -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-10 -bottom-20 -right-20 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-lg bg-white bg-opacity-10 p-8 rounded-2xl shadow-2xl"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full md:w-1/2 text-white"
            >
              <h1 className="text-5xl font-bold mb-4">
                Hello, I am{" "}
                <span className="block mt-2">
                  <TypeAnimation
                    sequence={[
                      'Hemant Pandey',
                      1000,
                      'A Web Developer',
                      1000,
                      'A UI Designer',
                      1000,
                      'Full Stack Developer',
                      1000,
                    ]}
                    wrapper="span"
                    speed={50}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300"
                    repeat={Infinity}
                  />
                </span>
              </h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg mb-8 leading-relaxed text-gray-200"
              >
                Passionate web developer with expertise in creating stunning user experiences. 
                Specializing in modern web technologies and UI/UX design principles to deliver 
                exceptional digital solutions that exceed client expectations.
              </motion.p>

              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <a href="#contact">Contact me</a>
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <a href={resume} download className="text-white">Download CV</a>
                </motion.button>
              </div>

              <div className="flex gap-4">
                <motion.a
                  whileHover={{ y: -5 }}
                  href="https://github.com/Harshpandey7042"
                  target="_blank"
                  className="text-white hover:text-purple-300 transition-colors duration-300"
                >
                  <FaGithub size={24} /> {/* Updated icon */}
                </motion.a>
                <motion.a
                  whileHover={{ y: -5 }}
                  href="https://www.linkedin.com/in/hemant-pandey-868182265/"
                  target="_blank"
                  className="text-white hover:text-blue-300 transition-colors duration-300"
                >
                  <FaLinkedin size={24} /> {/* Updated icon */}
                </motion.a>
                <motion.a
                  whileHover={{ y: -5 }}
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  className="text-white hover:text-cyan-300 transition-colors duration-300"
                >
                  <FaTwitter size={24} /> {/* Updated icon */}
                </motion.a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full md:w-1/2"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-30"
                ></motion.div>
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src="/images/maindp.jpg"
                  alt="Hemant Pandey"
                  className="relative rounded-full border-4 border-white/20 shadow-2xl w-full max-w-md mx-auto"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Home;

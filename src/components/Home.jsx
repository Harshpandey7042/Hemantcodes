import React, { useState, useEffect } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Download, ChevronDown, Code, Layout, Star } from "lucide-react";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main
      id="home"
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-slate-800 p-4 relative overflow-hidden"
    >
      {/* Animated particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="stars-container">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              initial={{
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.5 + 0.3,
              }}
              animate={{
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Gradient blobs */}
        <motion.div
          className="absolute w-96 h-96 bg-emerald-700 rounded-full opacity-5 blur-3xl"
          animate={{
            x: ["-20%", "10%", "-20%"],
            y: ["-20%", "10%", "-20%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute right-0 bottom-0 w-96 h-96 bg-slate-700 rounded-full opacity-10 blur-3xl"
          animate={{
            x: ["10%", "-10%", "10%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-sm bg-white/5 border border-white/10 p-8 rounded-2xl shadow-2xl"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full md:w-1/2 text-white"
            >
              <div className="hidden md:flex mb-2  items-center gap-2 text-emerald-400">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-center bg-emerald-900/30 px-3 py-1 rounded-full text-sm"
                >
                  <Code size={14} className="mr-1" /> Full Stack Developer
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex items-center bg-emerald-900/30 px-3 py-1 rounded-full text-sm"
                >
                  <Layout size={14} className="mr-1" /> UI Designer
                </motion.div>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Hello, I am {/* For mobile - static text */}
                <span className="block mt-3 text-3xl md:hidden text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300">
                  Hemant Pandey
                </span>
                {/* For desktop/laptop - animation */}
                <span className="hidden md:block mt-3">
                  <TypeAnimation
                    sequence={[
                      "Hemant Pandey",
                      1000,
                      "Web Developer",
                      1000,
                      "UI Designer",
                      1000,
                      "FullStack",
                      1000,
                    ]}
                    wrapper="span"
                    speed={50}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300"
                    repeat={Infinity}
                  />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg mb-8 leading-relaxed text-gray-300"
              >
                Passionate web developer with expertise in creating stunning
                user experiences. Specializing in modern web technologies and
                UI/UX design principles to deliver exceptional digital solutions
                that exceed client expectations.
              </motion.p>

              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3 rounded-lg font-medium shadow-lg hover:shadow-emerald-700/30 transition-all duration-300 flex items-center gap-2"
                >
                  <a href="#contact" className="flex items-center">
                    Contact me <ChevronDown size={16} className="ml-1" />
                  </a>
                </motion.button>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(75, 85, 99, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-gray-700 to-slate-600 text-white px-8 py-3 rounded-lg font-medium shadow-lg hover:shadow-gray-700/30 transition-all duration-300 border border-white/10 flex items-center gap-2"
                >
                  <a
                    href="/Hemant Resume.pdf"
                    download
                    className="flex items-center"
                  >
                    Download CV <Download size={16} className="ml-1" />
                  </a>
                </motion.button>
              </div>

              <div className="flex gap-5 mb-2">
                <motion.a
                  whileHover={{ y: -5, color: "#6ee7b7" }}
                  href="https://github.com/Harshpandey7042"
                  target="_blank"
                  className="text-gray-300 hover:text-emerald-300 transition-all duration-300"
                >
                  <FaGithub size={24} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -5, color: "#6ee7b7" }}
                  href="https://www.linkedin.com/in/hemant-pandey-868182265/"
                  target="_blank"
                  className="text-gray-300 hover:text-emerald-300 transition-all duration-300"
                >
                  <FaLinkedin size={24} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -5, color: "#6ee7b7" }}
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  className="text-gray-300 hover:text-emerald-300 transition-all duration-300"
                >
                  <FaTwitter size={24} />
                </motion.a>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-8 flex items-center gap-3 text-gray-400 text-sm"
              >
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-700 to-slate-600 border-2 border-gray-800 flex items-center justify-center text-xs text-white font-medium"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="flex items-center">
                  <Star
                    size={14}
                    className="text-yellow-400 mr-1"
                    fill="#facc15"
                  />
                  <span className="text-yellow-400 font-medium">4.9</span>
                  <span className="ml-1">client satisfaction</span>
                </div>
              </motion.div>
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
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-500 rounded-full blur-3xl opacity-20"
                ></motion.div>
                <div className="relative p-1 rounded-full bg-gradient-to-r from-emerald-600/30 to-green-500/30">
                  <motion.img
                    whileHover={{ scale: 1.02 }}
                    src="/images/dp.png"
                    alt="Hemant Pandey"
                    className="rounded-full border-4 border-white/10 shadow-2xl w-full max-w-md mx-auto"
                  />

                  {/* Floating badges */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="absolute -bottom-5 -left-5 bg-gray-800 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/30 shadow-lg"
                    style={{ backdropFilter: "blur(8px)" }}
                  >
                    <span className="flex items-center gap-1">
                      <Code size={14} />
                      <span className="font-medium">React.js</span>
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute -top-5 right-10 bg-gray-800 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/30 shadow-lg"
                    style={{ backdropFilter: "blur(8px)" }}
                  >
                    <span className="flex items-center gap-1">
                      <Layout size={14} />
                      <span className="font-medium">UI Design</span>
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <a
            href="#about"
            className="animate-bounce flex flex-col items-center text-gray-400 hover:text-emerald-400 transition-colors"
          >
            <span className="text-sm mb-1">Scroll Down</span>
            <ChevronDown size={20} />
          </a>
        </motion.div>
      </div>
    </main>
  );
};

export default Home;

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code, Server, Database, Globe, Cpu, Zap, Award } from "lucide-react";

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skills = [
    {
      category: "Frontend",
      icon: <Code size={20} />,
      items: [
        { name: "HTML", level: 90, color: "#E34F26" },
        { name: "CSS", level: 85, color: "#1572B6" },
        { name: "JavaScript", level: 80, color: "#F7DF1E" },
        { name: "React", level: 50, color: "#61DAFB" },
        { name: "Tailwind", level: 55, color: "#06B6D4" },
        { name: "React Native", level: 50, color: "#61DAFB" },
      ]
    },
    {
      category: "Backend",
      icon: <Server size={20} />,
      items: [
        { name: "Node.js", level: 77, color: "#339933" },
        { name: "Python", level: 60, color: "#3776AB" },
        { name: "Express.js", level: 77, color: "#000000" },
        { name: "API", level: 77, color: "#F7DF1E" },
      ]
    },
    {
      category: "Database",
      icon: <Database size={20} />,
      items: [
        { name: "MongoDB", level: 80, color: "#47A248" },
        { name: "PostgreSQL", level: 80, color: "#336791" },
        { name: "Firebase", level: 80, color: "#FFCA28" },
      ]
    },
    {
      category: "Tools & Platforms",
      icon: <Globe size={20} />,
      items: [
        { name: "GitHub", level: 80, color: "#181717" },
        { name: "WordPress", level: 75, color: "#21759B" },
        { name: "Hostinger", level: 70, color: "#673DE6" },
        { name: "SEO", level: 65, color: "#00A36C" },
      ]
    },
  ];

  return (
    <section 
      className="py-20 relative overflow-hidden" 
      id="Skills"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)"
      }}
    >
      {/* Optimized background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              background: `rgba(${100 + i * 20}, ${150 + i * 10}, ${200 + i * 5}, 0.3)`,
              width: `${200 + i * 30}px`,
              height: `${200 + i * 30}px`,
              left: `${(i * 15) % 100}%`,
              top: `${(i * 20) % 100}%`,
              filter: "blur(60px)",
            }}
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true, margin: "-50px" }}
            className="inline-block px-6 py-2 bg-indigo-500/10 rounded-full text-indigo-300 mb-4 backdrop-blur-sm border border-indigo-500/20"
          >
            <Cpu className="inline-block mr-2" size={16} /> Technical Expertise
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
          >
            My Professional Skills
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            Delivering comprehensive solutions with expertise across modern web technologies
          </motion.p>
        </motion.div>

        {/* Skills Grid - All visible at once */}
        <div className="space-y-12">
          {skills.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: catIndex * 0.05 }}
              className="mb-10"
            >
              <div className="flex items-center mb-6 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/10">
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 mr-3 text-white">
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white">{category.category}</h3>
                <div className="ml-auto flex items-center gap-2 text-indigo-300 text-sm">
                  <Award size={16} />
                  <span>{category.items.length} Skills</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    whileHover={{ 
                      y: -5,
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 shadow-lg hover:shadow-2xl transition-shadow duration-300"
                  >
                    {/* Animated gradient border */}
                    <div 
                      className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${skill.color}30, transparent)`,
                      }}
                    />
                    
                    <div className="p-5 relative z-10">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-xl font-bold text-white group-hover:text-white transition-colors">
                          {skill.name}
                        </h4>
                        <motion.div 
                          className="text-lg font-bold px-3 py-1 rounded-full"
                          style={{ 
                            backgroundColor: `${skill.color}20`,
                            color: skill.color 
                          }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {skill.level}%
                        </motion.div>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="relative h-2.5 w-full bg-gray-700/50 rounded-full overflow-hidden mb-4">
                        <motion.div
                          className="absolute top-0 left-0 h-full rounded-full"
                          style={{ 
                            backgroundColor: skill.color,
                            boxShadow: `0 0 10px ${skill.color}50`
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 0.8,
                            delay: 0.1 + index * 0.05,
                            ease: [0.25, 0.1, 0.25, 1]
                          }}
                        >
                          <motion.div
                            className="absolute right-0 top-0 h-full w-2"
                            style={{ backgroundColor: skill.color }}
                            animate={{
                              opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </motion.div>
                      </div>
                      
                      {/* Skill badges */}
                      <div className="flex flex-wrap gap-2">
                        <span 
                          className="px-2.5 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: `${skill.color}15`,
                            color: skill.color,
                            border: `1px solid ${skill.color}40`
                          }}
                        >
                          {skill.level >= 80 ? '⭐ Expert' : skill.level >= 60 ? '🎯 Advanced' : '📈 Intermediate'}
                        </span>
                        
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-300 border border-white/20">
                          {category.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Bottom accent line */}
                    <motion.div 
                      className="h-1" 
                      style={{ backgroundColor: skill.color }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Technologies", value: "17+", icon: <Code size={20} /> },
            { label: "Categories", value: "4", icon: <Database size={20} /> },
            { label: "Expert Level", value: "8+", icon: <Award size={20} /> },
            { label: "Years Experience", value: "2+", icon: <Zap size={20} /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg mb-3 text-white">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
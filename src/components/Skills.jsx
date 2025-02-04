import { motion } from "framer-motion"

const Skills = () => {
  const skills = [
    { name: "HTML", level: 90, color: "#E34F26" },
    { name: "CSS", level: 85, color: "#1572B6" },
    { name: "JavaScript", level: 80, color: "#F7DF1E" },
    { name: "React", level: 50, color: "#61DAFB" },
    { name: "Node.js", level: 77, color: "#339933" },
    { name: "MongoDB", level: 80, color: "#47A248" },
    { name: "Python", level: 60, color: "#3776AB" },
    { name: "GitHub", level: 80, color: "#181717" },
    { name: "SEO", level: 65, color: "#00A36C" },
    { name: "WordPress", level: 75, color: "#21759B" },
    { name: "Hostinger", level: 70, color: "#673DE6" },
    { name: "Tailwind", level: 55, color: "#06B6D4" },
  ]

  return (
    <section className="Skills py-16 bg-gradient-to-br from-blue-900 via-blue-600 to-purple-700 " id="Skills">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-12 text-center text-[#Ffff]"
        >
          My Skills
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2" style={{ color: skill.color }}>
                  {skill.name}
                </h3>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                  <motion.div
                    className="h-2.5 rounded-full"
                    style={{ backgroundColor: skill.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
                <p className="text-sm text-gray-600">Proficiency: {skill.level}%</p>
              </div>
              <div className="h-1" style={{ backgroundColor: skill.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills


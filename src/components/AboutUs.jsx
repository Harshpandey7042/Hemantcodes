import React from 'react';

const AboutUs = () => {
  const [isHovered, setIsHovered] = React.useState(false);

  // Background animation with CSS
  const generateParticles = () => {
    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push(
        <div
          key={i}
          className={`
            absolute w-2 h-2 bg-blue-500 rounded-full opacity-20
            animate-float
          `}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }}
        />
      );
    }
    return particles;
  };

  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "Node.js", level: 70 },
  ];

  return (
    <div className=" bg-gradient-to-br from-blue-50 to-indigo-50 p-4 relative overflow-hidden">
      {/* Animated background particles */}
      {generateParticles()}

      <div className="max-w-7xl mx-auto mt-4 p-6 bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image Section */}
          <div className="w-full md:w-1/2 relative group">
            <div 
              className="relative rounded-full overflow-hidden border-8 border-white shadow-2xl transition-transform duration-500 hover:scale-105"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="aspect-square relative">
                <img
                  src="/images/maindp.jpg "
                  alt="Hemant Pandey"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-blue-500/50 to-transparent opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-100' : ''}`} />
              </div>
            </div>
            
            {/* Floating skill cards */}
            <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 space-y-2 hidden md:block">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="bg-white p-2 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-sm font-medium text-gray-800">{skill.name}</div>
                  <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 space-y-6">
            <h1 className="text-5xl font-bold text-indigo-800 mb-8">
              About Me
            </h1>
            
            <div className="space-y-4 text-gray-700">
              <p className="flex items-center gap-2 text-lg">
                <span className="text-3xl">👋</span>
                Hello, I'm Hemant, a passionate web developer with a creative mindset.
              </p>
              
              <p className="text-lg leading-relaxed">
                I specialize in crafting engaging and user-friendly web experiences using technologies like HTML, CSS,
                JavaScript, React.js, and more.
              </p>
              
              <p className="text-lg leading-relaxed">
                My goal is to create digital solutions that not only meet but exceed client expectations, bringing their
                ideas to life with precision and creativity.
              </p>
              
              <p className="text-lg font-medium">
                Let's connect and work together to build something amazing!
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Contact Me
              </button>
              <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
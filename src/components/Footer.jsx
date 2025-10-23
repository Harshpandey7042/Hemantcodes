import React from 'react';
import { Github, Linkedin, Instagram, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900">
      {/* Enhanced decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 rounded-full opacity-5 blur-2xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Enhanced Quick Links Section */}
          <div className="hidden md:block text-center md:text-left">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-400 mb-8">
              Navigation
            </h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`/${link.toLowerCase()}`} 
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-300"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transform group-hover:translate-x-2 transition-all duration-300">→</span>
                    <span className="ml-2">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enhanced Connect Section */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-400 mb-8">
              Let's Connect
            </h3>
            <div className="flex justify-center space-x-8 mb-10">
              {[
                { Icon: Github, color: "hover:text-indigo-400", link: "#" },
                { Icon: Linkedin, color: "hover:text-blue-400", link: "#" },
                { Icon: Instagram, color: "hover:text-violet-400", link: "#" },
              ].map(({ Icon, color, link }, index) => (
                <a 
                  key={index}
                  href={link} 
                  className={`text-gray-300 ${color} transform hover:scale-125 transition-all duration-300`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={28} />
                </a>
              ))}
            </div>
            <div className="space-y-4 text-gray-300">
              <a 
                href="tel:+7011677112" 
                className="flex items-center justify-center space-x-3 hover:text-indigo-400 transition-all duration-300 group"
              >
                <Phone size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                <span>+7011677112</span>
              </a>
              <a 
                href="mailto:hemantpandey900@gmail.com" 
                className="flex items-center justify-center space-x-3 hover:text-indigo-400 transition-all duration-300 group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>hemantpandey900@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Enhanced Skills Section */}
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-400 mb-8">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              {[
                { name: "React", color: "from-blue-500 to-blue-600" },
                { name: "JavaScript", color: "from-amber-400 to-amber-500" },
                { name: "Node.js", color: "from-emerald-500 to-emerald-600" },
                { name: "Tailwind", color: "from-cyan-400 to-cyan-500" },
                { name: "HTML5", color: "from-orange-500 to-orange-600" },
                { name: "CSS3", color: "from-violet-500 to-violet-600" }
              ].map((skill) => (
                <span 
                  key={skill.name}
                  className={`px-4 py-2 bg-gradient-to-r ${skill.color} rounded-full text-white 
                    shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 
                    transition-all duration-300 cursor-default`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-gray-700/30">
          <p className="text-center text-gray-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-400">
              Hemant Pandey
            </span>
            
            
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
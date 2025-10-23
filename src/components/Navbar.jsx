import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Download } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
      // Determine active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleLinkClick = (section) => {
    setIsOpen(false);
    setActiveSection(section);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-2 shadow-lg' 
        : 'py-4'
    }`}>
      {/* New background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        
        {/* Glass effect overlay when scrolled */}
        {scrolled && <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo/Name */}
          <div className="flex items-center">
            <a
              href="#home"
              onClick={() => handleLinkClick('home')}
              className="group flex items-center text-white text-2xl font-bold tracking-wider"
            >
              <span className="relative overflow-hidden">
                <span className="inline-block transition-transform duration-300 group-hover:translate-y-full">
                  Hemant Pandey
                </span>
                <span className="absolute top-0 left-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-emerald-400">
                  Hemant Pandey
                </span>
              </span>
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => {
              const lowerItem = item.toLowerCase();
              const isActive = activeSection === lowerItem;
              
              return (
                <a
                  key={item}
                  href={`#${lowerItem}`}
                  onClick={() => handleLinkClick(lowerItem)}
                  className={`relative px-4 py-2 rounded-lg text-lg font-medium transition-all duration-300 
                    ${isActive 
                      ? 'text-white' 
                      : 'text-gray-300 hover:text-white'}
                    group overflow-hidden`}
                >
                  <span className="relative z-10">{item}</span>
                  {isActive && (
                    <span className="absolute inset-0 bg-emerald-900/30 rounded-lg"></span>
                  )}
                  <span className={`absolute bottom-0 left-0 w-full h-1 
                    transition-all duration-300 transform 
                    ${isActive ? 'bg-emerald-500 h-1' : 'bg-emerald-600/80 h-0.5'}
                    rounded-t-lg group-hover:h-1`}></span>
                </a>
              );
            })}
            
            {/* Resume Button */}
            <a
              href="/Hemant Resume.pdf"
              download
              className="relative ml-2 bg-emerald-600 text-white px-6 py-3 rounded-lg text-lg font-medium 
                overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-emerald-700/30"
            >
              <span className="absolute inset-0 w-full h-full transition duration-300 
                bg-gradient-to-r from-emerald-600 to-green-500 opacity-0 
                group-hover:opacity-100"></span>
              <span className="relative flex items-center justify-center gap-2">
                Resume <Download size={18} />
              </span>
            </a>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-300 
                hover:text-white hover:bg-emerald-800/30 focus:outline-none focus:ring-2 
                focus:ring-inset focus:ring-emerald-500 transition-colors duration-300"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className={`relative md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 py-2 space-y-1 bg-gray-900/95 backdrop-blur-md rounded-b-lg shadow-2xl">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item, index) => {
            const lowerItem = item.toLowerCase();
            const isActive = activeSection === lowerItem;
            
            return (
              <a
                key={item}
                href={`#${lowerItem}`}
                onClick={() => handleLinkClick(lowerItem)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all 
                  duration-300 transform ${isActive ? 'bg-emerald-900/30 text-white' : 'text-gray-300'}
                  hover:bg-emerald-900/20 hover:text-emerald-100 hover:translate-x-1`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {item}
              </a>
            );
          })}
          
          <a
            href="/Resume.pdf"
            download
            className="flex items-center justify-center gap-2 w-full mt-3 bg-emerald-600 
              text-white py-3 rounded-lg text-base font-medium 
              hover:bg-emerald-500 transition-all duration-300 shadow-md"
          >
            Download Resume <Download size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
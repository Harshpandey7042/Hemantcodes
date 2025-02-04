import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-purple-900 via-violet-800 to-purple-900 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a 
              href="#home" 
              className="text-white text-2xl font-bold tracking-wider hover:text-purple-200 transition-colors duration-300"
            >
              Hemant Pandey
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-100 hover:text-white hover:bg-purple-700 px-4 py-3 rounded-lg text-lg font-medium transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                {item}
              </a>
            ))}
            <a
              href="/Resume.pdf"
              download
              className="ml-2 bg-purple-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-purple-500 transition-colors duration-300 transform hover:scale-105"
            >
              Resume
            </a>
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-purple-200 hover:text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-300 transition-colors duration-300"
            >
              <span className="sr-only">Open main menu</span>
              <svg 
                className="h-6 w-6" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-100 hover:text-white hover:bg-purple-700 block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="block mt-2 text-center bg-purple-600 text-white mx-3 py-2 rounded-lg text-base font-medium hover:bg-purple-500 transition-colors duration-300"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
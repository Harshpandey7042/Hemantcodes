import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt 
} from "react-icons/fa";
import { Send, CheckCircle, MessageSquare, User, Mail } from "lucide-react";

const ContactForm = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    isSubmitting: false,
    isSubmitted: false,
    error: null
  });

  const formRef = useRef(null);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ ...formStatus, isSubmitting: true });
    
    // Simulate form submission
    setTimeout(() => {
      console.log("Form submitted:", formState);
      setFormStatus({ isSubmitting: false, isSubmitted: true, error: null });
      setFormState({ name: "", email: "", subject: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormStatus({ isSubmitting: false, isSubmitted: false, error: null });
      }, 5000);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)"
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              background: i % 2 === 0 
                ? "linear-gradient(45deg, #0bc181, #06b986)" 
                : "linear-gradient(45deg, #00bba5, #0ca287)",
              width: `${Math.random() * 500 + 100}px`,
              height: `${Math.random() * 500 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: "blur(70px)",
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 20 + 15,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 bg-indigo-500/10 rounded-full text-indigo-300 mb-4 backdrop-blur-sm border border-indigo-500/20"
          >
            <MessageSquare className="inline-block mr-2" size={16} /> Let's Connect
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4 text-white"
          >
            Get In Touch
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Have a project in mind or want to explore working together? I'd love to hear from you.
            Drop me a message and I'll get back to you as soon as possible.
          </motion.p>
        </motion.div>

        {/* Main contact container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Left side - Contact Info */}
            <div className="lg:w-2/5 bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 lg:p-12 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                <div className="absolute w-96 h-96 rounded-full bg-white/30 -top-20 -left-20"></div>
                <div className="absolute w-64 h-64 rounded-full bg-white/20 bottom-10 -right-20"></div>
              </div>
              
              <div className="relative z-10">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-white mb-8"
                >
                  Contact Information
                </motion.h3>
                
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="bg-white/10 p-3 rounded-lg mr-4">
                      <FaEnvelope className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white/70 font-medium mb-1">Email</h4>
                      <a href="mailto:hemantpandey900@gmail.com" className="text-white hover:text-indigo-200 transition-colors">
                        Hemantpandey900@gmail.com
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="bg-white/10 p-3 rounded-lg mr-4">
                      <FaPhone className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white/70 font-medium mb-1">Phone</h4>
                      <a href="tel:+917011677112" className="text-white hover:text-indigo-200 transition-colors">
                        +91 7011677112
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="bg-white/10 p-3 rounded-lg mr-4">
                      <FaMapMarkerAlt className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white/70 font-medium mb-1">Location</h4>
                      <p className="text-white">
                        Noida 
                      </p>
                    </div>
                  </motion.div>
                </div>
                
                {/* Social links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-12"
                >
                  <h4 className="text-white/70 font-medium mb-4">Connect With Me</h4>
                  <div className="flex space-x-5">
                    <motion.a
                      whileHover={{ y: -5, scale: 1.1 }}
                      href="https://github.com/harshpandey7042"
                      target="_blank"
                      className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-all duration-300"
                    >
                      <FaGithub size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -5, scale: 1.1 }}
                      href="https://www.linkedin.com/in/hemant-pandey-868182265/"
                      target="_blank"
                      className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-all duration-300"
                    >
                      <FaLinkedin size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -5, scale: 1.1 }}
                      href="https://twitter.com/yourusername"
                      target="_blank"
                      className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-all duration-300"
                    >
                      <FaTwitter size={20} />
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Right side - Contact Form */}
            <div className="lg:w-3/5 bg-white/5 backdrop-blur-md p-8 lg:p-12">
              {formStatus.isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <CheckCircle className="text-green-400 mb-6" size={60} />
                  <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-gray-300 mb-8">
                    Thank you for reaching out! I'll get back to you as soon as possible.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormStatus({ isSubmitting: false, isSubmitted: false, error: null })}
                    className="px-6 py-3 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 rounded-lg transition-all duration-300 border border-indigo-500/20"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold text-white mb-6"
                  >
                    Send Me a Message
                  </motion.h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                          <User size={16} />
                        </span>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          value={formState.name}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500"
                          placeholder="Hemant Pandey"
                          required
                        />
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                        Email Address
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                          <Mail size={16} />
                        </span>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          value={formState.email}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500"
                          placeholder="Hemant@gmail.com"
                          required
                        />
                      </div>
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500"
                      placeholder="Project Inquiry"
                      required
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="5"
                      value={formState.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500"
                      placeholder="Your message here..."
                      required
                    ></textarea>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="pt-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={formStatus.isSubmitting}
                      className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 ${
                        formStatus.isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                    >
                      {formStatus.isSubmitting ? (
                        <>
                          <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send size={18} className="ml-1" />
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
        
     
      </div>
    </section>
  );
};

export default ContactForm;
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Magnetic from './Magnetic';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 inline-block"
            >
              Available for Internships & Projects
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-animate-gradient bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
                Nishant Chauhan
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
              Results-driven Front-End Developer specializing in building responsive, user-centric web applications with modern JavaScript frameworks.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Magnetic strength={0.2}>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition-all shadow-xl shadow-blue-600/20"
                >
                  View Projects <ArrowRight size={18} />
                </motion.a>
              </Magnetic>
              
              <div className="flex items-center gap-4">
                {[
                  { icon: <Github size={20} />, href: "https://github.com/NisRajVats" },
                  { icon: <Linkedin size={20} />, href: "https://linkedin.com/in/nishantrajput393" },
                  { icon: <Mail size={20} />, href: "mailto:rajputnishant393@gmail.com" }
                ].map((social, i) => (
                  <Magnetic key={i} strength={0.4}>
                    <a 
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 rounded-full glass border border-white/10 hover:border-blue-500/50 hover:text-blue-400 transition-all block"
                    >
                      {social.icon}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto group">
              {/* Profile Image with Creative Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-full transform rotate-6 scale-105 animate-pulse group-hover:rotate-12 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-emerald-500/20 rounded-full transform -rotate-3 scale-105 group-hover:-rotate-6 transition-transform duration-700"></div>
              
              <div className="relative z-10 w-full h-full rounded-full border-2 border-white/10 p-3 bg-dark/40 backdrop-blur-sm group-hover:border-blue-500/30 transition-all duration-500">
                <div className="w-full h-full rounded-full overflow-hidden border border-white/5 bg-dark shadow-2xl">
                  <img 
                    src="/images/profile-pic (2).png" 
                    alt="Nishant Chauhan" 
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 scale-110 hover:scale-100"
                  />
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 glass p-4 rounded-2xl border-blue-500/30 z-20 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="text-xs font-bold text-white tracking-wider">FRONT-END DEV</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

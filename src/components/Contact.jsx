import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { Mail, Phone, Github, Linkedin, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <Section id="contact" title="Get In Touch" className="pb-32">
      <div className="glass rounded-3xl p-8 md:p-12 border-blue-500/20 relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Let's build something <br /><span className="text-emerald-400">amazing together.</span></h3>
            <p className="text-gray-400 mb-8 max-w-md">
              I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6">
              <a href="mailto:rajputnishant393@gmail.com" className="flex items-center gap-4 group">
                <div className="p-4 rounded-2xl bg-white/5 text-blue-400 group-hover:bg-blue-400 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Me</p>
                  <p className="text-lg text-white font-medium">rajputnishant393@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+919518045548" className="flex items-center gap-4 group">
                <div className="p-4 rounded-2xl bg-white/5 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Call Me</p>
                  <p className="text-lg text-white font-medium">+91 9518045548</p>
                </div>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center">
             <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                   <MessageSquare size={20} className="text-blue-400" /> Connect Online
                </h4>
                <div className="flex flex-col gap-4">
                  <a href="https://linkedin.com/in/nishantrajput393" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="flex items-center gap-3">
                      <Linkedin size={20} className="text-blue-400" />
                      <span className="text-white font-medium">LinkedIn</span>
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-white transition-colors">/nishantrajput393</span>
                  </a>
                  
                  <a href="https://github.com/NisRajVats" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="flex items-center gap-3">
                      <Github size={20} className="text-white" />
                      <span className="text-white font-medium">GitHub</span>
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-white transition-colors">/NisRajVats</span>
                  </a>
                </div>
                
                <div className="mt-8 text-center">
                   <p className="text-sm text-gray-500">© 2025 Nishant Chauhan. Built with React & Tailwind.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;

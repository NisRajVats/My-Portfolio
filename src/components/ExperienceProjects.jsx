import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Section from './Section';
import { ExternalLink, Github, Calendar, Briefcase } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-3xl overflow-hidden group flex flex-col h-full border-white/5 hover:border-blue-500/30 transition-colors duration-500"
    >
      <div style={{ transform: "translateZ(50px)" }} className="p-8 flex-1">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            project.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
          }`}>
            {project.status}
          </span>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Github size={20} />
          </a>
        </div>
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{project.title}</h3>
        <p className="text-blue-500 text-xs font-medium mb-4">{project.subtitle}</p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t, i) => (
            <span key={i} className="text-[10px] text-gray-500 font-mono uppercase">#{t}</span>
          ))}
        </div>
      </div>
      <div className="px-8 py-4 bg-white/5 border-t border-white/5 flex justify-between items-center mt-auto">
        <span className="text-xs text-gray-400">View Source</span>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
          <ExternalLink size={16} />
        </a>
      </div>
    </motion.div>
  );
};

const ExperienceProjects = () => {
  const experiences = [
    {
      company: 'OctaNet Services Pvt Ltd.',
      role: 'Front-End Developer Intern',
      period: 'Aug 2024 - Sep 2024',
      location: 'Remote',
      description: [
        'Developed a compelling and interactive landing page framework to enhance user engagement.',
        'Implemented smooth multimedia effects, including adjustable background videos.',
        'Constructed a well-organized and structured layout using semantic HTML5 and modern CSS practices.'
      ],
      link: 'https://github.com/NisRajVats/octanet-aug-Landing'
    }
  ];

  const projects = [
    {
      title: 'GROBS.AI',
      subtitle: 'AI Resume Analyser & Optimizer',
      status: 'In Progress',
      tech: ['React.js', 'Tailwind CSS', 'Supabase'],
      description: 'Currently developing the front-end for a full-stack, AI-powered platform to analyze and optimize resumes. Building a dynamic and responsive user interface with React and Tailwind CSS for a seamless user experience.',
      github: 'https://github.com/NisRajVats/Grobs.AI'
    },
    {
      title: 'Forgery-Detection',
      subtitle: 'Front-End Web Application',
      status: 'Completed',
      tech: ['React.js', 'JavaScript', 'CSS'],
      description: 'Developed a web-based tool to detect potential forgery in documents using fundamental React concepts. Implemented core front-end logic with React Hooks for state management and user interaction.',
      github: 'https://github.com/NisRajVats/Forgery-Detection'
    },
    {
      title: 'University Website Clone',
      subtitle: 'Static Web Project',
      status: 'Completed',
      tech: ['HTML5', 'CSS3'],
      description: 'Built a responsive, multi-page clone of the university website from scratch to solidify foundational web skills. Crafted the entire user interface using pure HTML5 and CSS3, focusing on semantic markup.',
      github: 'https://github.com/NisRajVats/University-Responsive-web'
    }
  ];

  return (
    <div className="space-y-32 mb-20">
      <Section id="experience" title="Professional Experience">
        <div className="max-w-4xl">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-12 border-l border-blue-500/30 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-dark"></div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-blue-400 font-medium">
                    <Briefcase size={16} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 text-gray-400 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {exp.period}
                  </span>
                  <span>{exp.location}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-gray-400 flex gap-3">
                    <span className="text-blue-500 mt-1.5 min-w-[6px] h-[6px] rounded-full bg-blue-500"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href={exp.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Github size={16} /> View on GitHub
              </a>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Key Projects">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </Section>
    </div>
  );
};

export default ExperienceProjects;

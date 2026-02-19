import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { Code2, Layout, Database, Wrench } from 'lucide-react';

const AboutSkills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Layout className="text-emerald-400" />,
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3']
    },
    {
      title: 'Backend & DB',
      icon: <Database className="text-purple-400" />,
      skills: ['FastAPI', 'PostgreSQL', 'Supabase', 'Firebase', 'SQL']
    },
    {
      title: 'AI & Automation',
      icon: <Code2 className="text-blue-400" />,
      skills: ['LangChain', 'Hugging Face', 'Selenium', 'Scrapy']
    },
    {
      title: 'Languages & Tools',
      icon: <Wrench className="text-orange-400" />,
      skills: ['Python', 'Java', 'C', 'Git', 'Docker', 'AWS/GCP']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Section id="about" title="About & Skills">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <motion.div 
          className="lg:col-span-1"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass p-8 rounded-3xl h-full border-blue-500/20">
            <h3 className="text-2xl font-bold mb-4 text-white">Who I Am</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              I am a results-driven Computer Science student at SRM University, specializing in front-end development with a passion for building responsive, user-centric web applications.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Currently, I'm architecting the front-end infrastructure for GROBS.AI, an AI-powered resume optimization platform, leveraging my internship experience to deliver scalable, intuitive solutions.
            </p>
          </div>
        </motion.div>

        <motion.div 
          id="skills"
          className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="glass p-6 rounded-2xl hover:bg-white/5 transition-colors border-white/5"
            >
              <div className="flex items-center gap-3 mb-4">
                {category.icon}
                <h4 className="font-semibold text-lg text-white">{category.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default AboutSkills;

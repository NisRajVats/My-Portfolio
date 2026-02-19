import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import { GraduationCap, Award, Trophy, Star } from 'lucide-react';

const EducationAwards = () => {
  const education = [
    {
      school: 'SRM University, Sonipat',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      period: 'Sep 2021 - May 2025 (Expected)',
      location: 'Sonepat, Haryana',
    }
  ];

  const achievements = [
    {
      title: 'SQL (Intermediate) Certification',
      issuer: 'HackerRank',
      year: '2025',
      icon: <Award className="text-blue-400" />
    },
    {
      title: 'September LeetCoding Challenge Completion',
      issuer: 'LeetCode',
      year: '2025',
      icon: <Trophy className="text-emerald-400" />
    },
    {
      title: 'CUCET Scholarship Awardee',
      issuer: 'Chandigarh University',
      year: '2021',
      icon: <Star className="text-yellow-400" />
    }
  ];

  return (
    <Section id="education" title="Education & Achievements">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <GraduationCap className="text-blue-400" /> Education
          </h3>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-3xl border-white/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <GraduationCap size={80} />
                </div>
                <h4 className="text-xl font-bold text-white mb-1">{edu.school}</h4>
                <p className="text-blue-400 font-medium mb-4">{edu.degree}</p>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Award className="text-emerald-400" /> Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 glass rounded-2xl border-white/5 hover:border-blue-500/20 transition-all group"
              >
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-blue-500/10 transition-colors">
                  {award.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{award.title}</h4>
                  <div className="flex gap-2 text-xs text-gray-400">
                    <span>{award.issuer}</span>
                    <span>•</span>
                    <span>{award.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default EducationAwards;

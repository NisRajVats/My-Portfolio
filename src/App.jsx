import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import ExperienceProjects from './components/ExperienceProjects';
import EducationAwards from './components/EducationAwards';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Background from './components/Background';

function App() {
  return (
    <div className="bg-dark text-white min-h-screen selection:bg-blue-500/30 selection:text-blue-200">
      <CustomCursor />
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <AboutSkills />
        <ExperienceProjects />
        <EducationAwards />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-gray-600 text-xs border-t border-white/5 relative z-10">
        Designed & Built by Nishant Chauhan
      </footer>
    </div>
  );
}

export default App;

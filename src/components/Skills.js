import React from 'react';

const Skills = () => {
  const skills = ["React JS", "Tailwind CSS", "Next.js", "Python", "Cisco Networking", "Figma"];
  return (
    <div className="glass-card p-8 xl:p-10 flex flex-col justify-start h-full">
      <div className="flex items-center gap-3 mb-6">
        <i className="fas fa-code text-3xl xl:text-4xl"></i>
        <h2 className="text-2xl xl:text-3xl font-bold text-gray-800">Technical Skills</h2>
      </div>
      <div className="flex flex-wrap gap-3 xl:gap-4">
        {skills.map(skill => (
          <span key={skill} className="badge px-4 py-2 xl:px-5 xl:py-3 text-base xl:text-lg hover:bg-purple-100 transition-colors">{skill}</span>
        ))}
      </div>
    </div>
  );
};

export default Skills;
import React from 'react';

const Experience = () => {
  return (
    <div className="glass-card p-8 xl:p-12">
      <div className="flex items-center gap-3 xl:gap-4 mb-8 text-purple-600">
        <i className="fas fa-project-diagram text-3xl xl:text-4xl"></i>
        <h2 className="text-2xl xl:text-3xl font-bold text-gray-800">Experience</h2>
      </div>
      <div className="space-y-8">
        <div className="border-l-4 border-purple-200 pl-6 xl:pl-8">
          <h3 className="text-xl xl:text-2xl font-bold text-gray-800">Personal Portfolio Website</h3>
          <p className="text-base xl:text-lg text-gray-500 mb-2 xl:mb-3">React & Tailwind CSS</p>
          <p className="text-base xl:text-lg text-gray-600">
            Developed a responsive glassmorphism style portfolio to showcase academic achievements.
          </p>
        </div>
        {/* 其他项目同理... */}
      </div>
    </div>
  );
};

export default Experience;
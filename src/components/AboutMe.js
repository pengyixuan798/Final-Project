import React from 'react';

const AboutMe = () => {
  return (
    <section className="md:col-span-4 glass-card overflow-hidden flex flex-col items-center text-center pb-12 xl:pb-16 h-full justify-between">
      {/* 头图和头像使用优雅的相对高度比例 */}
      <div className="gradient-header w-full h-48 xl:h-56 mb-24 xl:mb-28 relative">
        <div className="absolute -bottom-20 xl:-bottom-24 left-1/2 -translate-x-1/2 w-40 h-40 xl:w-48 xl:h-48 rounded-full border-[6px] border-white overflow-hidden bg-white shadow-xl">
          <img src="https://i.postimg.cc/59smnVLh/2ea3ba2e4eb61ff1750c9fe5c1de9fe4.jpg" alt="cat" className="w-full h-full object-cover" />
        </div>
      </div>
      
      {/* 文字不超纲，保证在各种屏幕都不容易断行 */}
      <h1 className="text-4xl xl:text-5xl font-extrabold text-purple-700 tracking-tight mt-2 px-4">Peng Yixuan</h1>
      <p className="text-2xl xl:text-3xl text-gray-500 font-semibold mt-3">BSIT Student</p>
      
      <div className="text-gray-400 text-lg xl:text-xl mt-6 space-y-3 px-8 xl:px-12">
        <p><i className="fas fa-map-marker-alt mr-3 xl:mr-4 text-purple-400 text-xl xl:text-2xl"></i> Baguio City, PH</p>
        <p><i className="fas fa-university mr-3 xl:mr-4 text-purple-400 text-xl xl:text-2xl"></i> University of the Cordilleras</p>
      </div>

      <div className="px-8 xl:px-12 mt-10 text-left w-full">
        <h2 className="text-2xl xl:text-3xl font-bold text-gray-800 mb-4 xl:mb-6 underline decoration-purple-300 decoration-4 xl:underline-offset-8">About Me</h2>
        <p className="text-gray-500 text-base xl:text-lg leading-relaxed">
          I am focusing on Web technologies. I enjoy exploring the intersection of design and code to build better digital experiences.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
import React from 'react';

const Education = () => {
  return (
    <div className="glass-card p-8 xl:p-10 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="text-3xl xl:text-4xl">🎓</span>
          <h2 className="font-bold text-gray-800 text-2xl xl:text-3xl">Education</h2>
        </div>
        <p className="text-gray-700 font-bold text-xl xl:text-2xl mb-1 xl:mb-2">University of the Cordilleras</p>
        <p className="text-base xl:text-lg text-gray-500 italic">Bachelor of Science in Information Technology</p>
        <p className="text-sm xl:text-base text-purple-600 mt-2 font-medium">Web Technology Track</p>
      </div>

      {/* 状态栏部分 */}
      <div className="mt-8 pt-6 border-t-2 border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <h2 className="font-bold text-gray-800 text-lg xl:text-xl">Current Status</h2>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <span className="relative flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-orange-500"></span>
          </span>
          <p className="text-orange-700 text-base font-black tracking-widest uppercase">Study Hard</p>
        </div>
      </div>
    </div>
  );
};

export default Education;
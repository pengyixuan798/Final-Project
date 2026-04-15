import React from 'react';
import './styles.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    // 外层容器 padding 放大到 p-10 md:p-16
    <div className="min-h-screen flex items-center justify-center p-10 md:p-16 overflow-x-hidden bg-[#f8f9fe]">
      {/* 放大背景装饰圈的尺寸匹配大屏幕 */}
      <div className="fixed top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-purple-200 rounded-full blur-[150px] opacity-40 z-[-1]"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-blue-200 rounded-full blur-[150px] opacity-40 z-[-1]"></div>

      {/* 调整容器，增加 max-w-6xl（约1150px）的宽度限制，让界面在宽屏居中且不再无限向两侧拉伸变大 */}
      <main className="w-[95vw] lg:w-[90vw] max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 xl:gap-8 items-stretch relative z-10 transition-all duration-300">
        
        {/* 第一排：左侧 AboutMe，右侧 Education 与 Skills 上下堆叠 */}
        <AboutMe />
        <div className="md:col-span-8 flex flex-col gap-8 xl:gap-14 h-full justify-between">
          <div className="flex-1">
            <Education />
          </div>
          <div className="flex-1">
            <Skills />
          </div>
        </div>

        {/* 接下来的格子独立成行，完全覆盖下方 (col-span-12) */}
        <div className="md:col-span-12 w-full">
          <Experience />
        </div>
        
        {/* Contact 根据要求覆盖最下面，占据 12 列满宽 */}
        <div className="md:col-span-12 w-full">
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
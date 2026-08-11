import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGithub,
  SiGit,
} from "react-icons/si";
import React from "react";

const Skills = () => {
  return (
    <section id='Skills' className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
      <div className="flex flex-col items-center text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          My Skills
        </p>

        <h2 className="mt-3 max-w-2xl text-2xl sm:text-3xl font-semibold leading-tight text-white">
          Building With Modern Technologies
        </h2>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-5">
        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-orange-500/30 ">
          <SiHtml5 className="text-3xl sm:text-4xl lg:text-5xl text-orange-500" />
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              Html5
            </h3>
            <span className="text-sm text-violet-300">95%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[95%] rounded-full bg-gradient-to-r
              from-orange-400
              to-red-500 "
            ></div>
          </div>
        </div>

        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/30 ">
          <SiCss className="text-3xl sm:text-4xl lg:text-5xl text-blue-500" />
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              Css3
            </h3>
            <span className="text-sm text-violet-300">90%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[90%] rounded-full bg-gradient-to-r
              from-cyan-400
              to-blue-500 "
            ></div>
          </div>
        </div>

        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/30 ">
          <SiJavascript className="text-3xl sm:text-4xl lg:text-5xl text-yellow-500" />
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              Java script
            </h3>
            <span className="text-sm text-violet-300">75%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[75%] rounded-full bg-gradient-to-r
              from-yellow-400
              to-yellow-600 "
            ></div>
          </div>
        </div>

        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/30 ">
          <SiReact className="text-3xl sm:text-4xl lg:text-5xl text-cyan-500" />
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              React
            </h3>
            <span className="text-sm text-violet-300">70%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[70%] rounded-full bg-gradient-to-r
              from-cyan-400
              to-blue-500 "
            ></div>
          </div>
        </div>

        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/30 ">
          <SiTailwindcss className="text-3xl sm:text-4xl lg:text-5xl text-sky-500" />
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              Tailwind css
            </h3>
            <span className="text-sm text-violet-300">88%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[88%] rounded-full bg-gradient-to-r
              from-sky-400
              to-cyan-500 "
            ></div>
          </div>
        </div>

        <div className=" w-full sm:w-[45%] lg:w-[30%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-white/30 ">
          <div className="flex justify-between items-center">
            <SiGit className="text-3xl sm:text-4xl lg:text-5xl text-white" />
            <SiGithub className="text-3xl sm:text-4xl lg:text-5xl text-white" />
          </div>
          <div className="flex justify-between items-center mt-6">
            <h3 className=" capitalize text-base sm:text-lg font-semibold text-white">
              Git & GitHub
            </h3>
            <span className="text-sm text-violet-300">50%</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden ">
            <div
              className="h-full w-[50%] rounded-full bg-gradient-to-r
              from-gray-500
              to-gray-400 "
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

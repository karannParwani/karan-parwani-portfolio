import { Code2, Briefcase, BookOpen, Target, Rocket } from "lucide-react";
import React from "react";

const About = () => {
  return (
    <section id='About' className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 px-6 md:px-12 lg:px-20 py-16 items-center ">
      <div className="flex-1">
        {/* Animations - paragraph */}

        {/* <div className="w-45 inline-flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden border border-[#7C3AED]/40 bg-[#7C3AED]/10">
          <span className=" text-[#A855F7] text-lg font-bold">&lt;</span>

          <p className=" text-sm font-semibold tracking-[0.18em] text-[#C4B5FD]">
            About Me
          </p>

          <span className=" text-[#A855F7] text-lg font-bold">/&gt;</span>
        </div> */}

        <p className="text-sm text-violet-500 font-semibold tracking-[0.18em] uppercase ">
          About Me
        </p>
        <h1 className="text-2xl max-w-[560px]  md:text-4xl font-semibold text-white mt-3">
          Passionate about creating clean, modern, and user-friendly web
          experiences.
        </h1>
        <p className="text-gray-400 max-w-[560px] mt-6 text-base md:text-lg text-justify">
          Hi, I'm Karan Parwani, a BCA graduate and Frontend Developer from
          Jaipur, India. I have a background in operations and I'm now
          transitioning into software development. I enjoy combining creativity
          with technology to create meaningful digital experiences. My journey
          is focused on continuous growth, improving my development skills, and
          becoming a better problem solver.
        </p>
      </div>

      {/* Right Cards */}

      <div className="flex-1">
        <div className="flex flex-wrap gap-5">
          <div className=" group w-full sm:w-[calc(50%-10px)] border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl hover:-translate-y-2  transition-all duration-300 hover:border-violet-500/40  p-5 md:p-6 ">
            <Code2
              size={32}
              className="text-violet-400 group-hover:rotate-6 transition duration-300 "
            />
            <h3 className="text-lg  md:text-xl text-white font-semibold mt-5 ">
              Building
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed">
              {" "}
              Building modern and responsive web applications with React.
            </p>
          </div>

          <div className=" group w-full sm:w-[calc(50%-10px)] border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl hover:-translate-y-2  transition-all duration-300 hover:border-violet-500/40  p-5 md:p-6 ">
            <BookOpen
              size={32}
              className="text-violet-400 group-hover:rotate-6 transition duration-300 "
            />
            <h3 className="text-lg  md:text-xl text-white font-semibold mt-5 ">
              Learning
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed">
              {" "}
              Exploring Full Stack Development with modern technologies.{" "}
            </p>
          </div>

          <div className=" group w-full sm:w-[calc(50%-10px)] border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl hover:-translate-y-2  transition-all duration-300 hover:border-violet-500/40  p-5 md:p-6 ">
            <Target
              size={32}
              className="text-violet-400 group-hover:rotate-6 transition duration-300 "
            />
            <h3 className="text-lg  md:text-xl text-white font-semibold mt-5 ">
              Problem Solving{" "}
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed">
              {" "}
              Creating clean, efficient, and user-focused solutions through
              code.
            </p>
          </div>

          <div className=" group w-full sm:w-[calc(50%-10px)] border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl hover:-translate-y-2  transition-all duration-300 hover:border-violet-500/40  p-5 md:p-6 ">
            <Rocket
              size={32}
              className="text-violet-400 group-hover:rotate-6 transition duration-300 "
            />
            <h3 className="text-lg  md:text-xl text-white font-semibold mt-5 ">
              Career Goal
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed">
              Working towards becoming a skilled Full Stack Developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from "react";
import Profile from "../assets/profileImg.png";
import { Download, ArrowUpRight } from "lucide-react";

const Home = () => {
  const scrollToProjects = () => {
    document.getElementById("Project")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const downloadResume = () => {
    const resumneLink = document.createElement("a");
    resumneLink.href = "/KarannResume.pdf";
    resumneLink.download = "/KarannResume.pdf";
    resumneLink.click();
  };

  return (
    <section
      id="Home"
      className=" max-w-7xl mx-auto flex flex-col lg:flex-row justify-center items-center gap-12 px-6 md:px-12 lg:px-20 py-6 md:py-8 overflow-hidden"
    >
      <div className="flex-1">
        <div className="flex flex-col gap-4">
          <div className="w-75 inline-flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden border border-[#7C3AED]/40 bg-[#7C3AED]/10">
            <span className=" text-[#A855F7] text-lg font-bold">&lt;</span>

            <p className=" text-sm font-semibold tracking-[0.18em] text-[#C4B5FD]">
              I'M A WEB DEVELOPER
            </p>

            <span className=" text-[#A855F7] text-lg font-bold">/&gt;</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#F9FAFB] font-['Plus Jakarta Sans'] ">
            Hi, I'm {""}
            <span
              style={{
                background: "linear-gradient(90deg, #6366F1, #A855F7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Karan Parwani
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-[#E5E7EB]">
            I build things for the web.
          </h2>
          <p className=" max-w-xl  text-base md:text-lg font-medium text-[#9CA3AF]">
            I'm a passionate web developer specializing in building exceptional
            digital experiences with modern technologies.
          </p>
        </div>
        <div className=" flex flex-wrap gap-4 mt-4">
          <button
            onClick={scrollToProjects}
            className="flex items-center gap-2 font-medium bg-[#7C3AED] text-white rounded-xl py-3 px-8 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
          >
            View My Work <ArrowUpRight size={18} />
          </button>
          <button
            onClick={downloadResume}
            className="flex items-center gap-2 border font-medium border-gray-600 shadow shadow-gray-700/50 text-white rounded-xl py-2 px-8 cursor-pointer hover:border-[#7C3AED] hover:text-[#A855F7] hover:-translate-y-1 transition-all duration-300"
          >
            Download CV <Download size={18} />
          </button>
        </div>
        <div className="mt-8">
          <p className="font-medium text-[#9CA3AF] text-sm md:text-base mb-4">
            TECHNOLOGIES I WORK WITH
          </p>

          <div className="flex justify-start gap-3 md:gap-5 flex-wrap">
            <span className=" px-3 py-2 md:px-4 md:py-2 text-sm md:text-base  rounded-lg border border-gray-700 text-gray-300 hover:border-orange-500  hover:text-orange-400 transition duration-300 ">
              HTML
            </span>
            <span className="px-3 py-2 md:px-4 md:py-2 text-sm md:text-base rounded-lg border border-gray-700 text-gray-300 hover:border-blue-500  hover:text-blue-400 transition duration-300">
              CSS
            </span>
            <span className="px-3 py-2 md:px-4 md:py-2 text-sm md:text-base rounded-lg border border-gray-700 text-gray-300 hover:border-yellow-500  hover:text-yellow-400 transition duration-300">
              Java Script
            </span>
            <span className="px-3 py-2 md:px-4 md:py-2 text-sm md:text-base rounded-lg border border-gray-700 text-gray-300 hover:border-blue-500  hover:text-blue-400 transition duration-300">
              React
            </span>
            <span className="px-3 py-2 md:px-4 md:py-2 text-sm md:text-base rounded-lg border border-gray-700 text-gray-300 hover:border-blue-500  hover:text-blue-400 transition duration-300">
              Tailwind
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative flex justify-center items-center mt-8 lg:mt-0 ">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 bg-violet-600/25  rounded-full blur-[80px] lg:blur-[110px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-52 md:h-52 lg:w-56 lg:h-56 bg-indigo-500/20 rounded-full blur-[60px] lg:blur-[90px] "></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] md:w-[350px] md:h-[350px] lg:w-[420px] lg:h-[420px] border rounded-full border-violet-500/15"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[280px] md:h-[280px] lg:w-[330px] lg:h-[330px] border rounded-full border-violet-500/10"></div>
        {/* <img
          src={Profile}
          alt="Profile"
          className="absolute  rounded-full  w-56 md:w-71 lg:w-106 object-cover"
        /> */}

        <img
          src={Profile}
          alt="Profile"
          className="
    relative
    w-52
    md:w-64
    lg:w-80
    xl:w-96
    -translate-y-4
    md:-translate-y-6
    lg:-translate-y-8
    select-none
    pointer-events-none
  "
          style={{
            WebkitMaskImage: `
      linear-gradient(
        to top,
        transparent 0%,
        rgba(0,0,0,0.1) 10%,
        rgba(0,0,0,0.35) 20%,
        rgba(0,0,0,0.7) 35%,
        black 55%,
        black 100%
      )
    `,
            maskImage: `
      linear-gradient(
        to top,
        transparent 0%,
        rgba(0,0,0,0.1) 10%,
        rgba(0,0,0,0.35) 20%,
        rgba(0,0,0,0.7) 35%,
        black 55%,
        black 100%
      )
    `,
          }}
        />
      </div>
    </section>
  );
};

export default Home;

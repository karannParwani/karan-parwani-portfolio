import { ArrowUpRight } from "lucide-react";
import React from "react";
import NetfilixClone from "../assets/NetfilixClone.png";
import SkuraCafe from "../assets/SakuraCafe.png";

const Project = () => {
  return (
    <section
      id="Project"
      className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 "
    >
      <div className="flex flex-col items-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          Featured Projects
        </p>
        <h2 className="mt-3 text-[20px] sm:text-2xl  md:text-3xl font-semibold leading-tight text-white">
          Projects I've built while learning and growing.
        </h2>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-8 ">
        <div className="w-full sm:w-[45%] lg:w-[45%] overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-xl hover:shadow-violet-500/10 ">
          <img
            src={NetfilixClone}
            alt="NetfilixClone"
            className="w-full h-52 object-cover rounded-t-2xl  border-b border-white/10 "
          />
          <div className="p-5">
            <h3 className="text-xl text-white font-semibold">Netflix Clone</h3>
            <p className="mt-2 text-gray-400 text-sm">
              A responsive Netflix-inspired landing page built using HTML and
              CSS.
            </p>
          </div>

          <div className="flex justify-center items-center w-full gap-2 p-5 ">
            <a
              href="https://karanflix-project.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full font-medium bg-[#7C3AED] text-white rounded-xl py-3 px-8 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
            >
              View Project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="w-full sm:w-[45%] lg:w-[45%] overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-xl hover:shadow-violet-500/10 ">
          <img
            src={SkuraCafe}
            alt="SakuraCafe"
            className="w-full h-52 object-cover rounded-t-2xl  border-b border-white/10 "
          />
          <div className="p-5">
            <h3 className="text-xl text-white font-semibold">Cafe Website</h3>
            <p className="mt-2 text-gray-400 text-sm">
              Modern and responsive cafe website with a clean UI design.
            </p>
          </div>

          <div className="flex justify-center items-center w-full gap-2 p-5 ">
            <a
              href="https://sukaracafe.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full font-medium bg-[#7C3AED] text-white rounded-xl py-3 px-8 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
            >
              View Project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;

import React from 'react'
import { Code2 } from "lucide-react";

const footer = () => {
  return (
    <footer className="bg-[#080b14] text-white px-4 md:px-6 lg:px-20 py-2">
      <div className="flex items-center flex-wrap justify-between gap-3 p-4 sm:p-6 rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-indigo-500/40 transition-all duration-300">
        <div className="flex gap-5 items-center">
          <p>
            <Code2 size={23} strokeWidth={2.5} className="text-purple-500" />
          </p>
          <p className="text-gray-300 text-sm sm:text-[15px] font-medium ">
            Let's connect and create something amazing together!
          </p>
        </div>
        <p className="text-gray-500 font-normal text-xs sm:text-sm ">
          2026 CodeCraft. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default footer
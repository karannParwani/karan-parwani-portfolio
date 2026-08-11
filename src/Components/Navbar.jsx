import React, { useEffect, useState } from "react";
import { Code2, Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handelScrolled = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handelScrolled);
    return () => {
      window.removeEventListener("scroll", handelScrolled);
    };
  }, []);

  return (
    <nav
      className={`flex justify-between items-center flex-wrap px-4 md:px-8 lg:px-12 py-4 sticky top-0 z-50     transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B12]/70 backdrop-blur-lg border-b border-white/10 shadow-lg"
          : "bg-transparent"
      } `}
    >
      <div className="flex w-full items-center gap-2 min-[850px]:w-auto ">
        <div
          style={{
            background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
          }}
          className="flex items-center justify-center h-8 w-10 rounded-xl "
        >
          <Code2 size={23} strokeWidth={2.5} />
        </div>
        <div className="text-2xl font-bold">
          Code
          <span
            style={{
              background: "linear-gradient(90deg, #6366F1, #A855F7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Craft
          </span>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="min-[850px]:hidden ml-auto "
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div>
        <ul className=" hidden min-[850px]:flex gap-5 md:gap-8 lg:gap-12 font-medium capitalize">
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Home"
              onClick={() => {
                setMenuOpen(false);
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#About"
            >
              About
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Skills"
            >
              Skills
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Project"
            >
              Projects
            </a>
          </li>
          {/* <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#"
            >
              Blog
            </a>
          </li> */}
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Contact"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
      <div>
        <a
          href="#contact-form"
          className="  items-center gap-1 hidden  min-[850px]:flex text-sm md:text-base font-medium bg-[#7C3AED] text-white rounded-3xl py-2 px-5 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
        >
          Hire Me <ArrowUpRight size={18} />
        </a>
      </div>
      {menuOpen && (
        <ul className="w-full sticky z-50 min-[850px]:hidden flex flex-col items-center gap-5 mt-5">
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Home"
            >
              Home
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#About"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Skills"
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Project"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
          </li>
          {/* <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#"
            >
              Blog
            </a>
          </li> */}
          <li>
            <a
              className=" hover:border-b-2 border-[#6207ff] transition duration-500 "
              href="#Contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="#contact-form"
              onClick={() => setMenuOpen(false)}
              className=" flex items-center gap-2 text-sm md:text-base font-medium bg-[#7C3AED] text-white rounded-3xl py-2 px-5 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
            >
              Hire Me <ArrowUpRight size={18} />
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;

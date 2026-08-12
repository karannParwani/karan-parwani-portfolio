import React, { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

// import "./App.css";

import {
  ArrowUpRight,
  Copy,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";

import { SiGithub, SiWhatsapp, SiInstagram } from "react-icons/si";
import { AiFillLinkedin } from "react-icons/ai";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await emailjs.send(
        "service_9e8aqrv",
        "template_loqkwmd",
        data,
        "TtPOhK1dCozPLkidy",
      );

      await emailjs.send(
        "service_9e8aqrv",
        "template_5gzhihr",
        data,
        "TtPOhK1dCozPLkidy",
      );

      localStorage.setItem("contactForm", JSON.stringify(data));

      reset();

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
      }, 2000);
    } catch (error) {
      console.error("EmailJS Error:", error);
    }
  };

  return (
    <section
      id="Contact"
      className="bg-[#080b14] text-white px-6 md:px-12 lg:px-20 pt-24 pb-8 "
    >
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center px-5 py-2 rounded-full border border-purple-500/50 bg-purple-500/5 text-purple-400  text-sm font-semibold tracking-[3px] ">
          <p>GET IN TOUCH</p>
        </div>
        <h2 className="mt-7 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          Let's Build <br />
          <span
            style={{
              background: "linear-gradient(90deg, #6366F1, #A855F7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {" "}
            Something Great
          </span>{" "}
        </h2>
        <p className="my-6  text-gray-600 text-lg max-w-xl font-medium ">
          {" "}
          Have a project in mind or just want to say hi? <br /> I'd love to hear
          from you!
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 p-4 sm:p-6 rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-indigo-500/40 transition-all duration-300">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className=" w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ">
                  <Mail size={21} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider ">
                    Email
                  </p>
                  <p className="text-sm md:text-base text-gray-200 font-medium mt-1 break-all">
                    {" "}
                    karanparwani067@gmail.com
                  </p>
                </div>
              </div>
              <button
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-white/5 border border-white/5 hover:bg-purple-500/10 hover:border-purple-500/20 transition-all duration-300"
                type="button"
                title="copyEmail"
                onClick={() => copyToClipboard("karanparwani067@gmail.com")}
              >
                <Copy size={17} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 sm:p-6 rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-indigo-500/40 transition-all duration-300">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className=" w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ">
                  <Phone size={21} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider ">
                    Phone
                  </p>
                  <p className="text-sm md:text-base text-gray-200 font-medium mt-1">
                    +91 9166294090
                  </p>
                </div>
              </div>
              <button
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-white/5 border border-white/5 hover:bg-purple-500/10 hover:border-purple-500/20 transition-all duration-300"
                type="button"
                title="copyPhone"
                onClick={() => copyToClipboard("9166294090")}
              >
                <Copy size={17} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 sm:p-6  rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-indigo-500/40 transition-all duration-300">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className=" w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ">
                  <MapPin size={21} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider ">
                    Location
                  </p>
                  <p className="text-sm md:text-base text-gray-200 font-medium mt-1 capitalize ">
                    Jaipur, rajasthan, india
                  </p>
                </div>
              </div>
              <button
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-white/5 border border-white/5 hover:bg-purple-500/10 hover:border-purple-500/20 transition-all duration-300"
                type="button"
                title="copyLocation"
                onClick={() => copyToClipboard("Jaipur, rajasthan, india")}
              >
                <Copy size={17} />
              </button>
            </div>

            <div className=" mt-10 flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-4 p-6 rounded-2xl border  bg-[#0c1120] border-purple-600/80 transition-all duration-300">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className=" w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center">
                  <UserCheck size={34} className="text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-green-500 font-semibold uppercase tracking-wider ">
                    Available for work
                  </p>
                  <p className="text-sm md:text-base text-gray-200 font-medium mt-1 ">
                    I'm currently open to new opportunities
                  </p>
                </div>
              </div>
              <a
                href="#contact-form"
                className=" px-5 py-2 rounded-xl flex items-center justify-center gap-1  bg-white/5 border border-white/5 hover:bg-purple-500/10 hover:border-purple-500/20 transition-all duration-300"
                type="button"
              >
                Hire Me <ArrowUpRight size={18} />
              </a>
            </div>

            <div className=" mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 ">
              <a
                href="https://github.com/karannParwani"
                target="_blank"
                rel="noopener noreferrer"
                className=" group w-full h-20 flex items-center justify-center rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-purple-500/50 hover:bg-purple-400/10 cursor-pointer  transition-all duration-300"
              >
                <SiGithub
                  size={40}
                  className="text-gray-400 group-hover:text-white"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/karan-parwani-99255a32a/"
                target="_blank"
                rel="noopener noreferrer"
                className=" group w-full h-20 flex items-center justify-center rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-purple-500/50 hover:bg-purple-400/10 cursor-pointer transition-all duration-300"
              >
                <AiFillLinkedin
                  size={45}
                  className="text-gray-400 group-hover:text-white"
                />
              </a>
              <a
                href="https://wa.me/919166294090"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full h-20 flex items-center justify-center rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-purple-500/50 hover:bg-purple-400/10 cursor-pointer transition-all duration-300"
              >
                <SiWhatsapp
                  size={40}
                  className="text-gray-400 group-hover:text-white"
                />
              </a>
              <a
                href="https://www.instagram.com/ikaran_edits/"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full h-20 flex items-center justify-center rounded-2xl border border-slate-800 bg-[#0c1120] hover:border-purple-500/50 hover:bg-purple-400/10 cursor-pointer transition-all duration-300"
              >
                <SiInstagram
                  size={40}
                  className="text-gray-400 group-hover:text-white"
                />
              </a>
            </div>
          </div>

          {/*  */}

          <div className="p-6  rounded-2xl border border-purple-500/40 bg-[#0c1120]">
            <form id="contact-form" onSubmit={handleSubmit(onSubmit)}>
              <h2 className="text-white font-medium capitalize ">
                Send Me a Message
              </h2>
              <p className="my-3 text-gray-400 font-medium text-sm">
                Fill out the form and I’ll get back to you soon.
              </p>
              <div className="grid grid-cols-1  sm:grid-cols-2 gap-4 mt-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-gray-300 font-medium mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    className="w-full px-4 py-2 rounded-xl border font-sans bg-[#0c1120] text-white placeholder:text-gray-500 border-purple-600/80 outline-none hover:bg-[#0c1120] focus:bg-[#0c1120] focus:border-purple-400 transition-all duration-300 "
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 3,
                        message: "Name must be at least 3 characters",
                      },
                      maxLength: {
                        value: 20,
                        message: "Name cannot exceed 20 characters",
                      },
                      pattern: {
                        value: /^[A-Za-z\s]+$/,
                        message: "Name can contain only letters",
                      },
                    })}
                  />
                  {errors.name && (
                    <p className="mt-2 flex items-center gap-2 text-xs font-medium text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-gray-300 font-medium mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    className="w-full px-4 py-2 rounded-xl border font-sans bg-[#0c1120] text-white placeholder:text-gray-500 border-purple-600/80 outline-none hover:bg-[#0c1120] focus:bg-[#0c1120] focus:border-purple-400 transition-all duration-300 "
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />

                  {errors.email && (
                    <p className="mt-2 flex items-center gap-2 text-xs font-medium text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="my-5">
                <label
                  htmlFor="Subject"
                  className="block text-sm text-gray-300 font-medium mb-2"
                >
                  Subject
                </label>
                <input
                  className="w-full px-4 py-2 rounded-xl border font-sans bg-[#0c1120] text-white placeholder:text-gray-500 border-purple-600/80 outline-none hover:bg-[#0c1120] focus:bg-[#0c1120] focus:border-purple-400 transition-all duration-300 "
                  id="Subject"
                  type="text"
                  placeholder="What's this about?"
                  {...register("Subject", {
                    required: "Subject is required",
                    minLength: {
                      value: 5,
                      message: "Subject must be at least 5 characters",
                    },
                    maxLength: {
                      value: 30,
                      message: "Subject cannot exceed 30 characters",
                    },
                  })}
                />

                {errors.Subject && (
                  <p className="mt-2 flex items-center gap-2 text-xs font-medium text-red-400">
                    {errors.Subject.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="Message"
                  className="block text-sm text-gray-300 font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  className=" h-32 resize-none w-full px-4 py-2 rounded-xl border font-sans bg-[#0c1120] text-white placeholder:text-gray-500 border-purple-600/80 outline-none hover:bg-[#0c1120] focus:bg-[#0c1120] focus:border-purple-400 transition-all duration-300 "
                  id="Message"
                  placeholder="Write your message..."
                  {...register("Message", {
                    required: "Message is required",
                    minLength: {
                      value: 10,
                      message: "Message must be at least 10 characters",
                    },
                    maxLength: {
                      value: 100,
                      message: "Message cannot exceed 100 characters",
                    },
                  })}
                />

                {errors.Message && (
                  <p className="mt-2 flex items-center gap-2 text-xs font-medium text-red-400">
                    {errors.Message.message}
                  </p>
                )}
              </div>

              <div className="flex justify-center items-center w-full gap-2 px-2 mt-4 ">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full font-medium bg-[#7C3AED] text-white rounded-xl py-3 px-8 hover:bg-[#6207ff] transition duration-300 cursor-pointer "
                >
                  {submitted ? "Submitted ✓" : "Send Message"}
                  {!submitted && <ArrowUpRight size={18} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

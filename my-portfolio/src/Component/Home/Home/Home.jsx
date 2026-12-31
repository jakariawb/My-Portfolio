import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { FaArrowRight, FaDownload, FaFileAlt } from 'react-icons/fa'
import { IoLogoReact } from 'react-icons/io5'
import { RiTailwindCssFill } from 'react-icons/ri'
import { SiNodedotjs } from 'react-icons/si'
import Social from '../../Social/Social'
import AboutMe from '../About/AboutMe'
import Skills from '../Skills/Skills'
import Progress from '../ProgressBar/Progress'
import Projects from '../Projects/Projects'
import Education from '../Education/Education'
import Contact from '../Contact/Contact'
import heroAvatar from '../../../assets/cv-photo.jpg'

export default function Home() {
  const stats = [
    { number: "15+", label: "Projects Completed" },
    { number: "10+", label: "Modern Technologies" },
    { number: "CSE", label: "Undergraduate Student" },
    { number: "100%", label: "Responsive & Clean Code" },
  ]

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section id="hero" className="min-h-[calc(100vh-80px)] flex flex-col justify-center pt-8 pb-16 relative">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-white/10 mb-6 shadow-md backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-gray-300 font-code tracking-wide">
                Available for New Projects & Developer Roles
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-5">
              Hi, I'm <span className="gradient-text">Md. Jakaria</span>
              <br />
              <span className="text-2xl sm:text-3xl lg:text-4xl text-gray-300 font-bold block mt-2">
                Frontend & Full Stack Developer
              </span>
            </h1>

            {/* Bio Description */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              A Computer Science & Engineering student passionate about crafting fast, accessible, and 
              visually engaging web applications with <span className="text-sky-300 font-semibold">React, Tailwind CSS, Node.js</span>, and modern web architecture.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#projects"
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-sky-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <FaArrowRight size={13} />
              </a>

              <a
                href="/resume.pdf"
                download="Md_Jakaria_Jomaddar_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold text-sky-300 bg-slate-900/80 border border-sky-500/30 hover:border-sky-400 hover:bg-slate-800 transition-all duration-300 shadow-lg shadow-sky-500/10 transform hover:-translate-y-0.5"
              >
                <FaDownload size={13} />
                <span>Download CV</span>
              </a>

              <Link
                to="/resume"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-gray-200 hover:text-white bg-slate-900/60 border border-white/10 hover:border-sky-400/40 transition-all duration-300"
              >
                <FaFileAlt size={13} />
                <span>View CV</span>
              </Link>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-2xl text-sm font-semibold text-gray-300 hover:text-white bg-slate-900/60 border border-white/10 hover:border-white/25 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons Component */}
            <div className="flex justify-center lg:justify-start">
              <Social showResumeBtn={false} />
            </div>
          </motion.div>

          {/* Right Hero Visual / Avatar with Floating Tech Pills */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-72 sm:w-80 md:w-96 aspect-square"
            >
              {/* Outer Glow Halo */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/40 via-cyan-500/40 to-indigo-600/40 rounded-full blur-2xl opacity-70 animate-pulse"></div>

              {/* Avatar Frame */}
              <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-500 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 border-4 border-slate-900">
                  <img
                    src={heroAvatar}
                    alt="Md. Jakaria Jomaddar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating Tech Chips - Continuous Floating Motion */}
              <motion.div
                animate={{ y: [-10, 10, -10], x: [-3, 3, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -left-2 sm:-left-6 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2"
              >
                <IoLogoReact className="text-xl text-[#61DAFB]" />
                <span className="text-xs font-semibold text-white font-code">React 19</span>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10], x: [3, -3, 3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -right-4 sm:-right-8 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2"
              >
                <RiTailwindCssFill className="text-xl text-[#06B6D4]" />
                <span className="text-xs font-semibold text-white font-code">Tailwind v4</span>
              </motion.div>

              <motion.div
                animate={{ y: [-8, 8, -8], x: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -left-2 sm:-left-4 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2"
              >
                <SiNodedotjs className="text-xl text-[#339933]" />
                <span className="text-xs font-semibold text-white font-code">Node / Express</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Quick Stats Highlights - Up-Down Scrolling Motion */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: false, amount: 0.2 }}
              className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 text-center hover:border-sky-500/30 transition-all duration-300"
            >
              <h3 className="text-3xl sm:text-4xl font-extrabold font-heading gradient-text mb-1">
                {stat.number}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Continuous Up-Down Floating Scroll Indicator */}
        <div className="flex justify-center mt-12">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 group text-gray-400 hover:text-sky-300 transition-colors"
          >
            <span className="text-[11px] font-code tracking-widest uppercase">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-white/20 group-hover:border-sky-400/50 flex justify-center pt-2 transition-colors"
            >
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-sky-400"
              />
            </motion.div>
          </a>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <AboutMe />

      {/* SKILLS SECTION */}
      <Skills />

      {/* PROFICIENCY PROGRESS BREAKDOWN */}
      <Progress />

      {/* FEATURED PROJECTS */}
      <Projects />

      {/* EDUCATION & JOURNEY */}
      <Education />

      {/* CONTACT SECTION */}
      <Contact />
    </div>
  )
}

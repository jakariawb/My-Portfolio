import React from 'react'
import AboutImage from '../../../assets/cv-photo.jpg'
import { motion } from "motion/react"
import { FaGraduationCap, FaCode, FaRocket, FaLaptopCode } from 'react-icons/fa'
import { FiCheckCircle } from 'react-icons/fi'

export default function AboutMe() {
  const highlights = [
    {
      icon: <FaGraduationCap className="text-xl text-sky-400" />,
      title: "B.Sc. in CSE",
      desc: "Computer Science & Engineering Student",
    },
    {
      icon: <FaCode className="text-xl text-indigo-400" />,
      title: "Frontend & MERN",
      desc: "React, Tailwind, Node.js, MongoDB",
    },
    {
      icon: <FaLaptopCode className="text-xl text-cyan-400" />,
      title: "Responsive Web",
      desc: "Mobile-first, accessible, clean UI/UX",
    },
    {
      icon: <FaRocket className="text-xl text-purple-400" />,
      title: "Fast Learner",
      desc: "Passionate about modern tech & best practices",
    },
  ]

  const keyPoints = [
    "Building scalable, responsive single-page web applications",
    "Translating Figma & UI mockups into pixel-perfect React components",
    "Integrating RESTful APIs, JWT authentication, and Firebase services",
    "Writing clean, modular, and maintainable JavaScript / React code",
  ]

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs uppercase font-code tracking-widest text-sky-400 font-semibold px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/40 inline-block mb-3">
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with layered effects */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm w-full">
              {/* Outer decorative gradient border */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-600 via-sky-400 to-indigo-500 rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

              {/* Main Card */}
              <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl">
                <img
                  src={AboutImage}
                  alt="Md. Jakaria Jomaddar"
                  className="w-full h-auto object-cover object-top aspect-square grayscale-[20%] group-hover:grayscale-0 transition duration-500"
                />

                {/* Floating status tag */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center gap-3 shadow-xl">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <div>
                    <p className="text-xs font-semibold text-white">Open to Opportunities</p>
                    <p className="text-[11px] text-gray-400">Frontend / MERN Developer Roles</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: 20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-4">
              I am <span className="gradient-text">Md. Jakaria</span>, a passionate Web Developer & CSE Student.
            </h3>

            <p className="text-gray-300 text-base leading-relaxed mb-4">
              I specialize in creating clean, fast, and responsive web applications using modern web technologies. 
              My journey began with a curiosity about how the web works, which quickly evolved into a dedicated 
              passion for building impactful, user-centric software.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              As a Computer Science & Engineering student, I bridge theoretical problem solving (Data Structures, 
              Algorithms, Database Architecture) with practical web engineering using <span className="text-sky-300 font-medium">React, Tailwind CSS, Node.js, Express, and MongoDB</span>.
            </p>

            {/* Quick check points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {keyPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300">
                  <FiCheckCircle className="text-sky-400 text-sm mt-0.5 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Highlight Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-sky-500/30 transition-all duration-300 text-left"
                >
                  <div className="mb-2">{item.icon}</div>
                  <h4 className="text-sm font-bold text-white mb-0.5">{item.title}</h4>
                  <p className="text-[11px] text-gray-400 leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

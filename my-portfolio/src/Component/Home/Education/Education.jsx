import React from 'react'
import { motion } from 'motion/react'
import { FaGraduationCap, FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import { FiCheckCircle } from 'react-icons/fi'

export default function Education() {
  const educationTimeline = [
    {
      degree: "B.Sc. in Computer Science & Engineering (CSE)",
      institution: "Undergraduate Studies in CSE",
      period: "Current Student",
      location: "Bangladesh",
      tag: "Computer Science",
      description: "Acquiring strong foundations in computing theory, algorithmic problem solving, software engineering, and database systems while specializing in modern web engineering.",
      highlights: [
        "Data Structures, Algorithms & Problem Solving",
        "Database Management Systems (SQL & MongoDB)",
        "Object-Oriented Programming (OOP)",
        "Web Engineering & Software System Architecture"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC) - Science",
      institution: "Science & Information Technology",
      period: "Completed",
      location: "Bangladesh",
      tag: "Pre-Engineering Science",
      description: "Completed science concentration with an emphasis on analytical mathematics, physics, and computing concepts that built the foundation for software engineering.",
      highlights: [
        "Higher Mathematics & Analytical Calculus",
        "Physics & Electrical Circuit Principles",
        "Information & Communication Technology (ICT)",
        "Logical Reasoning & Quantitative Problem Solving"
      ]
    }
  ]

  const experienceTimeline = [
    {
      role: "Frontend & Full Stack Developer",
      organization: "Self-Directed & Project Engineering",
      period: "2024 - Present",
      location: "Remote",
      tag: "Web Development",
      description: "Designing and developing production-grade web applications with modern frontend frameworks, responsive UI architecture, and robust REST APIs.",
      highlights: [
        "Architected WalletPay (FinTech digital wallet with real-time balance & transfers)",
        "Built Book Management System (MERN stack with JWT authentication & CRUD)",
        "Crafted pixel-perfect responsive user interfaces with Tailwind CSS v4 & DaisyUI",
        "Engineered secure backend endpoints and database schemas with Node.js & MongoDB"
      ]
    },
    {
      role: "Problem Solving & Open Source Contributor",
      organization: "Competitive Coding & Project Labs",
      period: "2023 - Present",
      location: "Online",
      tag: "Engineering Practices",
      description: "Continuously refining programming fundamentals, implementing modern React 19 standards, and contributing to open-source developer repositories.",
      highlights: [
        "Active Git & GitHub version control with clean commit workflows",
        "Optimized frontend performance, accessibility, and smooth Motion UI",
        "Practicing data structures and core algorithmic challenges regularly",
        "Experimenting with modern build pipelines (Vite, Rolldown) & state management"
      ]
    }
  ]

  return (
    <section id="education" className="py-24 relative">
      {/* Ambient background light */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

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
            Academic & Professional Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
            Education & <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            My educational background and hands-on milestones in software engineering.
          </p>
        </motion.div>

        {/* Two Column Layout: Education vs Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column: Education */}
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <FaGraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-white">Academic Education</h3>
                <p className="text-xs text-gray-400">Formal Computer Science Studies</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 flex-1">
              {educationTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: false, amount: 0.15 }}
                  className="p-6 sm:p-7 rounded-3xl bg-slate-900/70 border border-white/10 hover:border-sky-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between h-full min-h-[390px]"
                >
                  {/* Top content */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-code font-semibold px-3 py-1 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/40 flex items-center gap-1.5">
                        <FaCalendarAlt size={10} /> {item.period}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FaMapMarkerAlt size={11} className="text-sky-400" /> {item.location}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-heading text-white mb-1">
                      {item.degree}
                    </h4>
                    <p className="text-sm font-medium text-sky-400 mb-3">
                      {item.institution}
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom highlights */}
                  <div className="pt-4 border-t border-white/10 mt-auto">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block mb-2.5 font-code">
                      Key Highlights & Coursework:
                    </span>
                    <div className="space-y-2 mb-4">
                      {item.highlights.map((point, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                          <FiCheckCircle className="text-sky-400 mt-0.5 shrink-0 text-sm" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <span className="text-[10px] font-code px-2.5 py-0.5 rounded-full bg-slate-800 border border-white/10 text-sky-300">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Experience */}
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <FaBriefcase size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-white">Experience & Growth</h3>
                <p className="text-xs text-gray-400">Practical Projects & Developer Journey</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 flex-1">
              {experienceTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: false, amount: 0.15 }}
                  className="p-6 sm:p-7 rounded-3xl bg-slate-900/70 border border-white/10 hover:border-indigo-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between h-full min-h-[390px]"
                >
                  {/* Top content */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-code font-semibold px-3 py-1 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800/40 flex items-center gap-1.5">
                        <FaCalendarAlt size={10} /> {item.period}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FaMapMarkerAlt size={11} className="text-indigo-400" /> {item.location}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-heading text-white mb-1">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-indigo-300 mb-3">
                      {item.organization}
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom highlights */}
                  <div className="pt-4 border-t border-white/10 mt-auto">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block mb-2.5 font-code">
                      Key Highlights & Contributions:
                    </span>
                    <div className="space-y-2 mb-4">
                      {item.highlights.map((point, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                          <FiCheckCircle className="text-indigo-400 mt-0.5 shrink-0 text-sm" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <span className="text-[10px] font-code px-2.5 py-0.5 rounded-full bg-slate-800 border border-white/10 text-indigo-300">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

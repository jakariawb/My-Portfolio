import React from 'react'
import { motion } from "motion/react"
import { FiTrendingUp, FiCpu, FiLayers, FiShield } from 'react-icons/fi'

const skills = [
  { name: "HTML5 & Semantic Markup", level: 92, category: "Frontend" },
  { name: "CSS3 & Modern Layouts (Flexbox/Grid)", level: 88, category: "Frontend" },
  { name: "JavaScript (ES6+, Async, DOM)", level: 82, category: "Core" },
  { name: "React.js & State Management", level: 85, category: "Frontend" },
  { name: "Tailwind CSS & DaisyUI", level: 90, category: "Styling" },
  { name: "Node.js & Express.js REST APIs", level: 74, category: "Backend" },
  { name: "MongoDB & Database Modeling", level: 72, category: "Database" },
  { name: "Firebase Auth & Firestore", level: 80, category: "Cloud & Auth" },
  { name: "JWT Authentication & Security", level: 70, category: "Security" },
  { name: "Responsive & Mobile-First Design", level: 94, category: "Design" },
]

export default function SkillsProgress() {
  return (
    <section className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          {/* Ambient accent light */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Proficiency <span className="gradient-text">Breakdown</span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">
              Hands-on mastery across core web development domains and frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.8, delay: (index % 5) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: false, amount: 0.15 }}
                className="group"
              >
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-code tracking-wider text-sky-400/80 bg-sky-950/60 px-2 py-0.5 rounded text-[10px]">
                      {skill.category}
                    </span>
                    <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-code font-bold text-sky-400">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 2, delay: 0.15 + (index % 5) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: false }}
                    className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Stats Highlights Footer */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-3">
              <div className="flex justify-center mb-1 text-sky-400 text-lg"><FiTrendingUp /></div>
              <div className="text-2xl font-black font-heading text-white">100%</div>
              <div className="text-xs text-gray-400">Responsive Layouts</div>
            </div>
            <div className="p-3">
              <div className="flex justify-center mb-1 text-cyan-400 text-lg"><FiCpu /></div>
              <div className="text-2xl font-black font-heading text-white">Modern</div>
              <div className="text-xs text-gray-400">ES6+ & React 19</div>
            </div>
            <div className="p-3">
              <div className="flex justify-center mb-1 text-indigo-400 text-lg"><FiLayers /></div>
              <div className="text-2xl font-black font-heading text-white">MERN</div>
              <div className="text-xs text-gray-400">Full-Stack Capable</div>
            </div>
            <div className="p-3">
              <div className="flex justify-center mb-1 text-emerald-400 text-lg"><FiShield /></div>
              <div className="text-2xl font-black font-heading text-white">Secure</div>
              <div className="text-xs text-gray-400">Auth & Protected Routes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

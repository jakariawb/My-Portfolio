import React, { useState } from 'react'
import { motion } from "motion/react"
import { FaHtml5, FaCss3Alt, FaNode, FaGitAlt, FaNpm } from 'react-icons/fa'
import { IoLogoReact } from 'react-icons/io5'
import { RiTailwindCssFill } from 'react-icons/ri'
import { 
  SiJavascript, 
  SiDaisyui, 
  SiExpress, 
  SiMongodb, 
  SiFirebase, 
  SiFigma, 
  SiGithub, 
  SiPostman, 
  SiVite 
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { GiToken } from 'react-icons/gi'

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all')

  const skillCategories = {
    frontend: [
      { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" />, level: 'Advanced', percent: 90 },
      { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" />, level: 'Advanced', percent: 85 },
      { name: 'JavaScript (ES6+)', icon: <SiJavascript className="text-[#F7DF1E]" />, level: 'Proficient', percent: 82 },
      { name: 'React.js', icon: <IoLogoReact className="text-[#61DAFB]" />, level: 'Proficient', percent: 85 },
      { name: 'Tailwind CSS', icon: <RiTailwindCssFill className="text-[#06B6D4]" />, level: 'Advanced', percent: 90 },
      { name: 'DaisyUI', icon: <SiDaisyui className="text-[#1AD1A5]" />, level: 'Advanced', percent: 85 },
    ],
    backend: [
      { name: 'Node.js', icon: <FaNode className="text-[#339933]" />, level: 'Intermediate', percent: 72 },
      { name: 'Express.js', icon: <SiExpress className="text-white" />, level: 'Intermediate', percent: 75 },
      { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" />, level: 'Intermediate', percent: 70 },
      { name: 'Firebase Auth', icon: <SiFirebase className="text-[#FFCA28]" />, level: 'Proficient', percent: 80 },
      { name: 'JWT & Security', icon: <GiToken className="text-amber-400" />, level: 'Intermediate', percent: 68 },
    ],
    tools: [
      { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" />, level: 'Proficient', percent: 82 },
      { name: 'GitHub', icon: <SiGithub className="text-white" />, level: 'Proficient', percent: 85 },
      { name: 'VS Code', icon: <VscVscode className="text-[#007ACC]" />, level: 'Advanced', percent: 92 },
      { name: 'Figma', icon: <SiFigma className="text-[#F24E1E]" />, level: 'Intermediate', percent: 70 },
      { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" />, level: 'Intermediate', percent: 75 },
      { name: 'Vite', icon: <SiVite className="text-[#646CFF]" />, level: 'Proficient', percent: 85 },
      { name: 'npm', icon: <FaNpm className="text-[#CB3837]" />, level: 'Proficient', percent: 85 },
    ],
  }

  const allSkills = [
    ...skillCategories.frontend.map(s => ({ ...s, category: 'frontend' })),
    ...skillCategories.backend.map(s => ({ ...s, category: 'backend' })),
    ...skillCategories.tools.map(s => ({ ...s, category: 'tools' })),
  ]

  const displayedSkills = activeTab === 'all' 
    ? allSkills 
    : allSkills.filter(s => s.category === activeTab)

  return (
    <section id="skills" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs uppercase font-code tracking-widest text-sky-400 font-semibold px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/40 inline-block mb-3">
            Technical Proficiency
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            Modern tools, languages, and frameworks I use to build scalable web experiences.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Technologies' },
            { id: 'frontend', label: 'Frontend' },
            { id: 'backend', label: 'Backend & Database' },
            { id: 'tools', label: 'Tools & Workflow' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-sky-500/20'
                  : 'bg-slate-900/70 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {displayedSkills.map((skill, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 2, delay: (index % 6) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              key={skill.name}
              className="group p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-sky-500/40 hover:bg-slate-900/90 transition-all duration-300 flex flex-col items-center text-center shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1"
            >
              <div className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>
              <h3 className="text-sm font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                {skill.name}
              </h3>
              <span className="text-[11px] text-gray-400 font-code">
                {skill.level}
              </span>

              {/* Mini level progress indicator */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-700" 
                  style={{ width: `${skill.percent}%` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import { FaDownload, FaPrint, FaArrowLeft, FaGithub, FaLinkedinIn, FaExternalLinkAlt } from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'

export default function Resume() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="py-10 max-w-4xl mx-auto px-4 sm:px-6 print:py-0 print:px-0 print:max-w-none">
      {/* Top Action Bar - Hidden in Print */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-gray-300 hover:text-white hover:border-white/30 text-sm transition-all"
        >
          <FaArrowLeft size={12} />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-gray-200 hover:text-white hover:bg-slate-700 text-sm font-medium transition-all shadow-md cursor-pointer"
          >
            <FaPrint size={14} />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href="/resume.pdf"
            download="Md_Jakaria_Resume.pdf"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-500 hover:to-cyan-400 text-sm font-semibold transition-all shadow-lg shadow-sky-500/20"
          >
            <FaDownload size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <div className="bg-slate-900/90 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none print:p-6 print:rounded-none">
        {/* Header */}
        <header className="border-b border-white/10 print:border-gray-300 pb-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white print:text-black tracking-tight">
                MD. <span className="gradient-text print:text-blue-700 print:[-webkit-text-fill-color:initial]">JAKARIA</span>
              </h1>
              <p className="text-lg font-medium text-sky-400 print:text-blue-700 mt-1">
                Frontend & Full Stack (MERN) Web Developer
              </p>
              <p className="text-xs text-gray-400 print:text-gray-600 mt-1">
                Computer Science & Engineering (CSE) Undergraduate
              </p>
            </div>

            <div className="text-xs sm:text-sm text-gray-300 print:text-gray-700 space-y-1 text-left sm:text-right font-code">
              <div className="flex items-center sm:justify-end gap-2">
                <MdEmail className="text-sky-400 print:text-blue-700" />
                <a href="mailto:jakariaja043@gmail.com" className="hover:underline">
                  jakariaja043@gmail.com
                </a>
              </div>
              <div className="flex items-center sm:justify-end gap-2">
                <MdLocationOn className="text-sky-400 print:text-blue-700" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center sm:justify-end gap-2">
                <FaGithub className="text-sky-400 print:text-blue-700" />
                <a href="https://github.com/jakariawb" target="_blank" rel="noreferrer" className="hover:underline">
                  github.com/jakariawb
                </a>
              </div>
              <div className="flex items-center sm:justify-end gap-2">
                <FaLinkedinIn className="text-sky-400 print:text-blue-700" />
                <a href="https://www.linkedin.com/in/ja-jakaria-242b45366/" target="_blank" rel="noreferrer" className="hover:underline">
                  linkedin.com/in/ja-jakaria
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-2.5 font-code">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 print:text-gray-800 leading-relaxed">
            Passionate Computer Science & Engineering (CSE) student and Frontend / MERN Stack Web Developer specializing in building fast, responsive, and accessible web applications. Experienced in crafting clean user interfaces and full-stack systems using React 19, Tailwind CSS v4, JavaScript (ES6+), Node.js, Express.js, and MongoDB with secure JWT and Firebase authentication.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-2.5 font-code">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div>
              <span className="font-semibold text-white print:text-black block mb-1">Frontend:</span>
              <p className="text-gray-300 print:text-gray-700 leading-relaxed font-code text-xs">
                React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS v4, DaisyUI, Motion
              </p>
            </div>
            <div>
              <span className="font-semibold text-white print:text-black block mb-1">Backend & Database:</span>
              <p className="text-gray-300 print:text-gray-700 leading-relaxed font-code text-xs">
                Node.js, Express.js, MongoDB, RESTful APIs, Firebase Auth, JWT Security
              </p>
            </div>
            <div>
              <span className="font-semibold text-white print:text-black block mb-1">Tools & Platforms:</span>
              <p className="text-gray-300 print:text-gray-700 leading-relaxed font-code text-xs">
                Git, GitHub, VS Code, Vite, Postman, Figma, Netlify, Surge, Vercel, npm
              </p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-3 font-code">
            Key Projects
          </h2>
          <div className="space-y-4">
            {/* Project 1 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    Foyed Maker — Online Document & CV Generator Platform
                  </h3>
                  <a href="https://boisterous-dusk-071a2e.netlify.app/" target="_blank" rel="noreferrer" className="text-sky-400 print:text-blue-700 text-xs">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <span className="text-[11px] font-code text-sky-300 print:text-blue-700">
                  JavaScript · Tailwind CSS · HTML5 · CSS3 · Netlify Edge
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1">
                <li>Built a SaaS document creation platform for CVs, formal letters, invoices, and legal agreements.</li>
                <li>Developed interactive builders with real-time preview, automatic tax/invoice math, and A4 print export.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    WalletPay — FinTech Money Transaction System
                  </h3>
                  <a href="https://jha-west1.surge.sh" target="_blank" rel="noreferrer" className="text-sky-400 print:text-blue-700 text-xs">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <span className="text-[11px] font-code text-sky-300 print:text-blue-700">
                  React · Tailwind CSS · Node.js · Express · MongoDB
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1">
                <li>Designed digital wallet flow inspired by bKash/Nagad with real-time balance calculations.</li>
                <li>Engineered peer-to-peer money transfers, cash-in/out workflows, and searchable transaction history.</li>
              </ul>
            </div>
          
            {/* Project 3 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    Book Management & Library System
                  </h3>
                  <a href="https://github.com/jakariawb" target="_blank" rel="noreferrer" className="text-sky-400 print:text-blue-700 text-xs">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <span className="text-[11px] font-code text-sky-300 print:text-blue-700">
                  React · Tailwind CSS · Firebase Auth · JWT · MongoDB
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1">
                <li>Developed complete book inventory platform with full CRUD (Create, Read, Update, Delete) features.</li>
                <li>Integrated Firebase authentication, JWT-protected endpoints, category filters, and pagination.</li>
              </ul>
            </div>

            {/* Project 4 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    TechNexus — Gadget & Electronics Showcase
                  </h3>
                  <a href="https://github.com/jakariawb" target="_blank" rel="noreferrer" className="text-sky-400 print:text-blue-700 text-xs">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <span className="text-[11px] font-code text-sky-300 print:text-blue-700">
                  React · Tailwind CSS · DaisyUI · Vite
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1">
                <li>Engineered an e-commerce catalog featuring dynamic product search, category filtering, and cart state.</li>
                <li>Implemented fully responsive layout with smooth UI transitions and notifications.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* {projects 5} */}

         <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    Bistirno_Inventory-main important 
                  </h3>
                  <a href="https://inventory.bistirno.com.bd/pages/dashboard.html" target="_blank" rel="noreferrer" className="text-sky-400 print:text-blue-700 text-xs">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <span className="text-[11px] font-code text-sky-300 print:text-blue-700">
                 HTML, CSS, JavaScript , Python , Django
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1">
  <li>Bistirno Inventory Management is an architecture, interior design, and site management dashboard for tracking projects, budgets, and materials.</li>
  <li>Built core modules for project allocation, material requests, vendor procurement, purchase orders, and employee attendance & payroll.</li>
  <li>Implemented real-time project progress tracking (Ongoing, Completed, Pending) with budget vs. spending breakdowns across multiple active sites.</li>
</ul>
            </div>

        {/* Experience & Engineering Practice */}
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-2.5 font-code">
            Experience & Development Journey
          </h2>
          <div className="space-y-3">
            <div>
              <div className="flex flex-wrap items-center justify-between">
                <h3 className="text-sm font-bold text-white print:text-black">
                  Frontend & Full Stack Developer (Project Engineering)
                </h3>
                <span className="text-xs text-gray-400 print:text-gray-600 font-code">
                  2024 – Present · Remote
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-300 print:text-gray-700 space-y-1 mt-1">
                <li>Built production-ready web apps with responsive mobile-first layouts using React, Tailwind CSS, and DaisyUI.</li>
                <li>Designed RESTful APIs, MongoDB schemas, and secure JWT / Firebase authentication flows.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-2.5 font-code">
            Education
          </h2>
          <div className="space-y-2.5">
            <div>
              <div className="flex flex-wrap items-center justify-between">
                <h3 className="text-sm font-bold text-white print:text-black">
                  Bachelor of Science in Computer Science & Engineering (CSE)
                </h3>
                <span className="text-xs text-gray-400 print:text-gray-600 font-code">
                  Current Student · Bangladesh
                </span>
              </div>
              <p className="text-xs text-gray-300 print:text-gray-700 mt-0.5">
                Relevant Coursework: Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming (OOP), Web Engineering & System Design.
              </p>
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between">
                <h3 className="text-sm font-bold text-white print:text-black">
                  Higher Secondary Certificate (HSC) — Science
                </h3>
                <span className="text-xs text-gray-400 print:text-gray-600 font-code">
                  Completed · Bangladesh
                </span>
              </div>
              <p className="text-xs text-gray-300 print:text-gray-700 mt-0.5">
                Core Focus: Higher Mathematics, Physics, and Information & Communication Technology (ICT).
              </p>
            </div>
          </div>
        </section>

        {/* Core Competencies & Languages */}
        <section>
          <h2 className="text-base font-bold uppercase tracking-wider text-sky-400 print:text-blue-800 border-b border-white/10 print:border-gray-300 pb-1 mb-2.5 font-code">
            Core Competencies & Languages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300 print:text-gray-700">
            <div>
              <span className="font-semibold text-white print:text-black">Strengths: </span>
              Responsive UI/UX Implementation, Clean Modular Code, REST API Integration, Problem Solving
            </div>
            <div>
              <span className="font-semibold text-white print:text-black">Languages: </span>
              Bengali (Native), English (Professional Working Proficiency)
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

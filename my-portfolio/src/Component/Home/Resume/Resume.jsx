import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaDownload,
  FaPrint,
  FaArrowLeft,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaPhoneAlt,
  FaExternalLinkAlt,
} from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'

const skillRows = [
  {
    category: 'Frontend',
    items: 'HTML5, CSS3, Tailwind CSS, JavaScript, React.js (React Router, Hooks, Axios)',
  },
  {
    category: 'Backend & Programming',
    items: 'Node.js, Express.js, C, Python (Basic), Django (Basic)',
  },
  {
    category: 'Databases',
    items: 'MySQL, MongoDB (MongoDB Community Server & MongoDB Atlas)',
  },
  {
    category: 'Deployment & Tools',
    items:
      'Git, GitHub (Pull Requests, GitHub Pages, Actions), Vercel, Netlify, Firebase Hosting, VS Code, Figma, Canva',
  },
  {
    category: 'Creative & AI Tools',
    items: 'Google Flow, Kling AI (3D animation & visual asset prototyping)',
  },
  {
    category: 'Strengths',
    items: 'Responsive UI Design, Admin Panel Development, Team Collaboration, Problem Solving',
  },
]

const experienceItems = [
  {
    title: 'Frontend & Backend Developer (Team Project Contributor) — Tech Infinity',
    period: '2026 – Present',
    location: 'Dhaka (Natun Bazar), Bangladesh',
    bullets: [
      <>
        Contribute ~40% of frontend and backend development for <strong>Foyed Property</strong> (
        <code className="font-code text-sky-300 print:text-slate-800">foyedproperty</code>), a real
        estate buying, selling, renting, and leasing web application built alongside backend
        teammates.
      </>,
      <>
        Build frontend interfaces and navigation workflows for <strong>Foyed Maker</strong>, a
        collaborative web application in the Tech Infinity product suite.
      </>,
      <>
        Manage source control, team pull requests, and cloud deployment configurations using GitHub
        and Vercel.
      </>,
    ],
  },
  {
    title: 'Freelance Web Developer — Fiverr',
    period: 'December 2026 – Present',
    location: 'Remote',
    bullets: [
      <>
        Set up a freelance service profile focused on responsive web dashboards, MySQL/MongoDB
        database management, and basic-level Python/Django support for small web applications.
      </>,
    ],
  },
]

const selectedProjects = [
  {
    name: 'Bistirno Inventory Management System',
    tech: 'Collaborative — HTML, CSS, JavaScript, Basic Python/Django, GitHub',
    description: (
      <>
        Contributed updates to{' '}
        <code className="font-code text-sky-300 print:text-slate-800">
          rakibul1819/Bistirno_Inventory
        </code>{' '}
        via merged GitHub pull requests (November 2026) for an architecture, interior design, and
        site management dashboard with peer-to-peer money transfers, cash-in/out workflows, and
        searchable transaction history.
      </>
    ),
  },
  {
    name: 'Foyed Property Website',
    tech: 'Team Project — Full-Stack Web App, Vercel, GitHub',
    description:
      'Real estate platform for buying, selling, renting, and leasing properties; actively contributing frontend and backend modules and handling deployment pipelines on Vercel.',
  },
  {
    name: 'Foyed Maker Website',
    tech: 'Team Project — Frontend Web App',
    description:
      'Frontend development and live project deployment integration as part of the Tech Infinity web suite.',
  },
  {
    name: 'Personal Portfolio Website',
    tech: 'Frontend — React.js, Tailwind CSS, Vite, Netlify, GitHub',
    description: (
      <>
        Built and deployed a responsive personal developer portfolio with an interactive CV/resume
        view, project showcase, and Netlify deployment pipeline (
        <a
          href="https://agent-6b3617279141aef366b2--jakariaportfoliosite.netlify.app/"
          target="_blank"
          rel="noreferrer"
          className="text-sky-300 print:text-[#0f3d6e] underline"
        >
          Live Site
        </a>
        ).
      </>
    ),
  },
  {
    name: 'Build-Dragon-News',
    tech: 'Web App — Vercel, Firebase Hosting, GitHub Actions',
    description: (
      <>
        Built and maintained the{' '}
        <code className="font-code text-sky-300 print:text-slate-800">
          jakariawb/Build-Dragon-News
        </code>{' '}
        repository with automated deployment workflows configured for Vercel and Firebase Hosting.
      </>
    ),
  },
  {
    name: 'Dev Shop / Digitross E-Commerce Storefront',
    tech: 'Collaborative — b2roll, GitHub',
    description: (
      <>
        Provisioned the <strong>Dev Shop</strong> online storefront for the Digitross project (May
        2026) and collaborated on the{' '}
        <code className="font-code text-sky-300 print:text-slate-800">digitross-application</code>{' '}
        GitHub repository (July 2026).
      </>
    ),
  },
  {
    name: 'ESP32 RFID Student ID Scanner Prototype',
    tech: 'IoT / Hardware — ESP32, RC522, I2C OLED',
    description:
      'Built a microcontroller-based RFID scanner wired to an RC522 module and an I2C OLED display to scan student ID cards and display card UIDs.',
  },
  {
    name: 'React & Frontend UI Practice Projects',
    tech: 'React.js, React Router, Axios, HTML5, CSS3',
    description: (
      <>
        Created <strong>LowDetails.jsx</strong> (a lawyer profile and appointment booking component
        using <code className="font-code text-sky-300 print:text-slate-800">useParams</code>,{' '}
        <code className="font-code text-sky-300 print:text-slate-800">useLoaderData</code>, and{' '}
        <code className="font-code text-sky-300 print:text-slate-800">localStorage</code>), a{' '}
        <code className="font-code text-sky-300 print:text-slate-800">/rider</code> data-fetching
        module with <code className="font-code text-sky-300 print:text-slate-800">useEffect</code>{' '}
        and Axios, and responsive pure HTML5/CSS3 layouts including dual desktop/mobile mockups and
        an animated <strong>b2roll</strong> navigation bar with a CSS-only mobile menu toggle.
      </>
    ),
  },
]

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

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sky-300 hover:text-white hover:border-sky-400/50 text-sm font-medium transition-all"
          >
            <FaExternalLinkAlt size={12} />
            <span>A4 CV View</span>
          </a>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-gray-200 hover:text-white hover:bg-slate-700 text-sm font-medium transition-all shadow-md cursor-pointer"
          >
            <FaPrint size={14} />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href="/resume.pdf"
            download="Md_Jakaria_Jomaddar_CV.pdf"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-500 hover:to-cyan-400 text-sm font-semibold transition-all shadow-lg shadow-sky-500/20"
          >
            <FaDownload size={14} />
            <span>Download CV PDF</span>
          </a>
        </div>
      </div>

      {/* Main CV Sheet */}
      <div className="bg-slate-900/90 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none print:p-6 print:rounded-none">
        {/* Header */}
        <header className="border-b-2 border-sky-500/40 print:border-[#0f3d6e] pb-5 mb-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-white print:text-[#0f3d6e] tracking-wide">
              MD. <span className="gradient-text print:text-[#0f3d6e] print:[-webkit-text-fill-color:initial]">JAKARIA JOMADDAR</span>
            </h1>
            <p className="text-sm sm:text-base font-semibold text-sky-400 print:text-slate-700 mt-1">
              Full-Stack &amp; Frontend Web Developer | B.Sc. in CSE Undergraduate
            </p>
            <div className="mt-2.5 space-y-1 text-xs sm:text-sm text-gray-300 print:text-slate-600">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-2">
                  <MdLocationOn className="text-sky-400 print:text-[#0f3d6e] shrink-0" />
                  <span>House 59/7, Sibhanbagh, Dhanmondi, Dhaka, Bangladesh</span>
                </span>
                <span className="text-gray-600 print:text-slate-400 hidden sm:inline">|</span>
                <span className="flex items-center gap-1.5">
                  <FaGlobe className="text-sky-400 print:text-[#0f3d6e] text-xs shrink-0" />
                  <a
                    href="https://agent-6b3617279141aef366b2--jakariaportfoliosite.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline break-all"
                  >
                    Portfolio: agent-6b3617279141aef366b2--jakariaportfoliosite.netlify.app
                  </a>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1.5">
                  <FaPhoneAlt className="text-sky-400 print:text-[#0f3d6e] text-xs shrink-0" />
                  <a href="tel:+8801401813864" className="hover:underline">
                    +880 1401-813864
                  </a>
                </span>
                <span className="text-gray-600 print:text-slate-400 hidden sm:inline">|</span>
                <span className="flex items-center gap-1.5">
                  <MdEmail className="text-sky-400 print:text-[#0f3d6e] shrink-0" />
                  <a href="mailto:jakariaja043@gmail.com" className="hover:underline">
                    jakariaja043@gmail.com
                  </a>
                </span>
                <span className="text-gray-600 print:text-slate-400 hidden sm:inline">|</span>
                <span className="flex items-center gap-1.5">
                  <FaGithub className="text-sky-400 print:text-[#0f3d6e] shrink-0" />
                  <a
                    href="https://github.com/jakariawb"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    github.com/jakariawb
                  </a>
                </span>
                <span className="text-gray-600 print:text-slate-400 hidden sm:inline">|</span>
                <span className="flex items-center gap-1.5">
                  <FaLinkedinIn className="text-sky-400 print:text-[#0f3d6e] shrink-0" />
                  <a
                    href="https://www.linkedin.com/in/ja-jakaria-242b45366/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    linkedin.com/in/ja-jakaria-242b45366
                  </a>
                </span>
              </div>
            </div>
          </div>

          <img
            src="/cv-photo.jpg"
            alt="Md. Jakaria Jomaddar"
            className="w-24 h-28 sm:w-28 sm:h-34 object-cover object-top rounded-xl border-2 border-sky-500/40 print:border-[#0f3d6e] print:rounded-md shadow-lg print:shadow-none shrink-0"
          />
        </header>

        {/* Career Objective */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-2.5 font-code">
            Career Objective
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 print:text-slate-800 leading-relaxed">
            Motivated Computer Science and Engineering undergraduate and hands-on web developer
            skilled in building responsive user interfaces, admin dashboards, and database-driven
            backends using React.js, Node.js, Express.js, MySQL, and MongoDB, with basic-level
            familiarity in Python and Django. Seeking internship, freelance, or junior
            frontend/full-stack developer opportunities to apply practical web development skills to
            real-world products while continuing to grow in software engineering.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-2.5 font-code">
            Technical Skills
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <tbody>
                {skillRows.map((row) => (
                  <tr key={row.category} className="align-top">
                    <td className="py-1 pr-4 font-bold text-white print:text-slate-900 whitespace-nowrap w-44 sm:w-52">
                      {row.category}:
                    </td>
                    <td className="py-1 text-gray-300 print:text-slate-700 leading-relaxed">
                      {row.items}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Experience & Collaborative Work */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-3 font-code">
            Experience &amp; Collaborative Work
          </h2>
          <div className="space-y-4">
            {experienceItems.map((exp) => (
              <div key={exp.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-white print:text-slate-900">
                    {exp.title}
                  </h3>
                  <span className="text-xs text-gray-400 print:text-slate-600 italic font-code">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-sky-300/90 print:text-slate-700 mb-1.5">
                  {exp.location}
                </p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-300 print:text-slate-700 space-y-1">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-3 font-code">
            Selected Projects
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-xs sm:text-sm text-gray-300 print:text-slate-700">
            {selectedProjects.map((project) => (
              <li key={project.name}>
                <strong className="text-white print:text-slate-900">{project.name}</strong>{' '}
                <span className="text-sky-300/90 print:text-slate-600 italic text-xs">
                  ({project.tech})
                </span>
                <p className="mt-0.5 leading-relaxed">{project.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-2.5 font-code">
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-white print:text-slate-900">
              Bachelor of Science (B.Sc.) in Computer Science and Engineering (CSE)
            </h3>
            <span className="text-xs text-gray-400 print:text-slate-600 italic font-code">
              Fall 2026 – Present
            </span>
          </div>
          <p className="text-xs text-sky-300/90 print:text-slate-700 mb-1.5">
            European University of Bangladesh (EUB) — Dhaka, Bangladesh
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-300 print:text-slate-700">
            <li>
              <strong className="text-white print:text-slate-900">Relevant Coursework:</strong>{' '}
              Computer Fundamentals &amp; Lab, C Programming
            </li>
          </ul>
        </section>

        {/* Learning & Coding Practice */}
        <section className="mb-6">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-2.5 font-code">
            Learning &amp; Coding Practice
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-gray-300 print:text-slate-700">
            <li>
              <strong className="text-white print:text-slate-900">Programming Hero (2026):</strong>{' '}
              Participated in career guideline sessions and accessed free JavaScript, Python, and
              web engineering crash-course resources.
            </li>
            <li>
              <strong className="text-white print:text-slate-900">Problem-Solving Platforms:</strong>{' '}
              Active learner accounts on{' '}
              <strong className="text-white print:text-slate-900">Codewars</strong> (
              <code className="font-code text-sky-300 print:text-slate-800">jakariawb</code>) and{' '}
              <strong className="text-white print:text-slate-900">Exercism</strong> (since September
              2026).
            </li>
          </ul>
        </section>

        {/* Languages & References */}
        <section>
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-400 print:text-[#0f3d6e] border-b border-white/10 print:border-slate-300 pb-1 mb-2.5 font-code">
            Languages &amp; References
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 print:text-slate-700 mb-1">
            <strong className="text-white print:text-slate-900">Bangla:</strong> Native &nbsp;|&nbsp;{' '}
            <strong className="text-white print:text-slate-900">English:</strong> Basic Working
            Proficiency (Technical Reading &amp; Documentation)
          </p>
          <p className="text-xs sm:text-sm text-gray-300 print:text-slate-700">
            <strong className="text-white print:text-slate-900">References:</strong> Available
            upon request.
          </p>
        </section>
      </div>
    </div>
  )
}

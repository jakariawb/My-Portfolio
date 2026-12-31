import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FiExternalLink, FiGithub, FiCheck, FiX, FiLayers } from 'react-icons/fi'
import { FaLaptopCode } from 'react-icons/fa'
import bookCover from '../../../assets/book-1771073_1280.jpg'
import FoyedPropertyImage from '../../../assets/Foyed.png'
import FoyedMakerImage from '../../../assets/FoyedMaker.png'
<<<<<<< HEAD
import WalletPay from '../../../assets/walletpay.png'
import BistirnoInventoryImage from '../../../assets/BistirnoInventory.jpg'
=======
import WalletPay from '../../../assets/WalletPay.png'
>>>>>>> 407bdf80fa029b660c954462cc2dc8b2867275f2

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 6,
      title: "Bistirno Inventory Management System",
      category: "Full Stack Web Application",
      type: "fullstack",
      image: BistirnoInventoryImage,
      description: "An architecture, interior design, and warehouse inventory management system for tracking stock-in/stock-out, employee & client profiles, budgets, and analytics.",
      longDescription: "Bistirno Inventory Management System is a full-stack web dashboard built with HTML, CSS, and JavaScript on the frontend, paired with a Python backend and Django admin panel. It supports warehouse overview, stock-in and stock-out tracking, quality checks, stock levels, employee & client profiles, and analytics metrics.",
      features: [
        "Warehouse Overview & Real-Time Stock Levels",
        "Stock-In & Stock-Out Inventory Workflows",
        "Employee & Client Profile Management",
        "Quality Check & Analytics Dashboard",
        "Python Backend & Django Admin Panel",
        "Responsive UI Built with HTML, CSS & JavaScript"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Python", "Django"],
      liveLink: "https://inventory.bistirno.com.bd/pages/dashboard.html",
      clientRepo: "https://inventory.bistirno.com.bd/pages/dashboard.html",
      gradient: "from-sky-600/30 via-indigo-600/20 to-slate-900",
      featured: true
    },

     {
      id: 5,
      title: "Foyed Property & Consultation",
      category: "Full Stack SaaS Application",
      type: "fullstack",
      image: FoyedPropertyImage,
      description: "Foyed Property & Consultation is a modern real estate web application.It allows users to buy, sell, rent, and lease properties easily",
      longDescription: "Foyed Property & Consultation delivers a user-friendly real estate experience, allowing users to explore property listings, buy, sell, rent, and lease residential or commercial properties through a convenient and organized platform.",
      features: [
        "Interactive Product Catalog with Live Search",
        "Cart & Wishlist State Management",
        "Product Rating & User Review Display",
        "Responsive UI Built with Tailwind & DaisyUI",
        "Instant Toast Feedback on Actions"
      ],
      technologies: ["HTML5", "CSS3","TailwindCSS", "JavaScript", "Python", "Django", "Mysql"],
      liveLink: "https://jakariawb.github.io/FoyedProperty",
      clientRepo: "https://github.com/jakariawb",
      gradient: "from-sky-600/30 via-teal-600/20 to-slate-900",
      featured: false
    },
    {
      id: 1,
      title: "Foyed Maker - Document & CV Generation Platform",
      category: "Full Stack SaaS Application",
      type: "fullstack",
      image: FoyedMakerImage,
      description: "A comprehensive online document generation platform to create, customize, and export professional CVs, formal job applications, business invoices, and agreements in minutes.",
      longDescription: "Foyed Maker is a full-featured web application designed to streamline document workflows. It empowers users to build ATS-friendly CVs, generate formal job letters, create auto-calculating business invoices with VAT/tax, and produce agreements with instantaneous export and print-ready formatting.",
      features: [
        "Interactive CV & Resume Maker with Live Section Previews",
        "Formal Letter & Job Application Generator",
        "Invoice & Receipt Engine with Automated Tax/Discount Math",
        "Agreement & Contract Template System",
        "Direct Print & A4 Document Export",
        "Responsive Glassmorphic UI Built with Tailwind CSS"
      ],
      technologies: ["HTML5", "CSS3","TailwindCSS", "JavaScript", "Python", "Django", "Mysql"],
      liveLink: "https://boisterous-dusk-071a2e.netlify.app/",
      clientRepo: "https://github.com/jakariawb",
      gradient: "from-purple-600/30 via-indigo-600/20 to-slate-900",
      featured: true
    },
    {
      id: 2,
      title: "WalletPay - FinTech Money Transaction System",
      category: "Full Stack FinTech Application",
      type: "fullstack",
      image: WalletPay,
      description: "A secure digital wallet application inspired by bKash and Nagad. Empowers users to manage digital balances, send money instantly to peers, cash out, and monitor searchable transaction histories.",
      longDescription: "WalletPay provides a seamless financial workflow tailored for modern digital payments. It features end-to-end transaction security, role-based user/agent/admin dashboards, live balance recalculation, and a responsive interface designed for both mobile and desktop screens.",
      features: [
        "Real-Time Wallet Balance Tracking",
        "Instant Peer-to-Peer Send Money",
        "Cash Out & Cash In Workflows",
        "Comprehensive Transaction History & Search",
        "Protected User & Admin Dashboards",
        "Responsive Mobile-First UI"
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS", "DaisyUI", "Node.js", "Express", "MongoDB"],
      liveLink: "https://jha-west1.surge.sh",
      clientRepo: "https://github.com/jakariawb",
      serverRepo: "https://github.com/jakariawb",
      gradient: "from-blue-600/30 via-cyan-600/20 to-slate-900",
      featured: true
    },
    {
      id: 3,
      title: "Book Management & Library System",
      category: "Full Stack Web Application",
      type: "fullstack",
      image: bookCover,
      description: "A full-featured library and book management platform where users can catalog, discover, add, update, and review books with secure authentication.",
      longDescription: "Built with a MERN architecture and Firebase authentication, this application allows users and librarians to manage extensive book inventories, categorize genres, read user reviews, and enjoy pagination and responsive layouts.",
      features: [
        "User Authentication (Firebase & JWT)",
        "Full CRUD (Create, Read, Update, Delete) Books",
        "Dynamic Search & Genre Categorization",
        "Pagination & Rating System",
        "Protected Routes for Book Updates",
        "Clean, Accessible Dark & Light Theming"
      ],
      technologies: ["React", "Tailwind CSS", "Firebase Auth", "JWT", "Node.js", "Express", "MongoDB"],
      liveLink: "https://github.com/jakariawb",
      clientRepo: "https://github.com/jakariawb",
      serverRepo: "https://github.com/jakariawb",
      gradient: "from-indigo-600/30 via-purple-600/20 to-slate-900",
      featured: true
    },
    {
      id: 4,
      title: "TechNexus - Modern Gadget Showcase & Store",
      category: "Frontend Web Application",
      type: "frontend",
      description: "A sleek consumer electronics and gadget shopping platform featuring dynamic product filtering, cart management, and interactive review systems.",
      longDescription: "TechNexus delivers an intuitive e-commerce experience with rapid search, multi-criteria filtering by brand and price, interactive product cards, and state-managed cart and wishlist features.",
      features: [
        "Interactive Product Catalog with Live Search",
        "Cart & Wishlist State Management",
        "Product Rating & User Review Display",
        "Responsive UI Built with Tailwind & DaisyUI",
        "Instant Toast Feedback on Actions"
      ],
      technologies: ["React", "Tailwind CSS", "DaisyUI", "JavaScript", "Vite"],
      liveLink: "https://github.com/jakariawb",
      clientRepo: "https://github.com/jakariawb",
      gradient: "from-sky-600/30 via-teal-600/20 to-slate-900",
      featured: false
    }

  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter)

  return (
    <section id="projects" className="py-24 relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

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
            Featured Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
            Recent <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            A selection of web applications showcasing my frontend craftsmanship and full-stack capabilities.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'fullstack', label: 'Full Stack / MERN' },
            { id: 'frontend', label: 'Frontend Apps' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-sky-500/20'
                  : 'bg-slate-900/70 border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: false, amount: 0.15 }}
              className="group flex flex-col rounded-3xl bg-slate-900/80 border border-white/10 overflow-hidden hover:border-sky-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-1.5"
            >
              {/* Project Card Banner */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950 flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-90"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center p-6 text-center`}>
                    <FaLaptopCode className="text-5xl text-sky-400/80 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-heading font-bold text-lg text-white">
                      {project.title.split(' - ')[0]}
                    </span>
                  </div>
                )}

                <div className="absolute top-4 left-4">
                  <span className="text-[11px] font-code font-semibold px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-sky-300">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-sky-300 transition-colors mb-2.5">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 5).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-code px-2.5 py-1 rounded-lg bg-slate-800/80 border border-white/5 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="text-[11px] font-code px-2 py-1 rounded-lg bg-slate-800/50 text-gray-400">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                      >
                        <FiExternalLink />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.clientRepo && (
                      <a
                        href={project.clientRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors border border-white/5"
                        title="GitHub Repo"
                      >
                        <FiGithub size={15} />
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-medium text-sky-400 hover:text-sky-300 underline underline-offset-4"
                  >
                    Details & Features
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-white/15 p-6 sm:p-8 shadow-2xl text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>

              <span className="text-xs font-code font-semibold uppercase tracking-wider text-sky-400">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-1 mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {selectedProject.longDescription || selectedProject.description}
              </p>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-2">
                  <FiLayers className="text-sky-400" /> Key Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                      <FiCheck className="text-emerald-400 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-code px-3 py-1 rounded-xl bg-slate-800 border border-white/10 text-sky-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {selectedProject.liveLink && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all shadow-lg shadow-sky-500/20"
                  >
                    <FiExternalLink />
                    <span>View Live Site</span>
                  </a>
                )}
                {selectedProject.clientRepo && (
                  <a
                    href={selectedProject.clientRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-200 bg-slate-800 hover:bg-slate-700 transition-colors border border-white/10"
                  >
                    <FiGithub />
                    <span>Client Repository</span>
                  </a>
                )}
                {selectedProject.serverRepo && (
                  <a
                    href={selectedProject.serverRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-200 bg-slate-800 hover:bg-slate-700 transition-colors border border-white/10"
                  >
                    <FiGithub />
                    <span>Server Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

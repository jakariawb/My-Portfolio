import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaFileAlt, FaBars, FaTimes } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi2'
import jackLogo from '../../../assets/jacklogo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/#hero' },
    { name: 'About', href: '/#about' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Education', href: '/#education' },
    { name: 'Contact', href: '/#contact' },
  ]

  const handleNavClick = (e, href) => {
    setIsOpen(false)
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '')
      if (location.pathname === '/') {
        e.preventDefault()
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 backdrop-blur-xl print:hidden ${
      scrolled 
        ? 'bg-[#080c14]/55 border-b border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.35)] py-3' 
        : 'bg-[#080c14]/30 border-b border-white/[0.06] py-4'
    }`}>
      {/* Subtle glossy glass shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.07] via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link 
          to="/#hero" 
          onClick={(e) => handleNavClick(e, '/#hero')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur opacity-70 group-hover:opacity-100 transition duration-300"></div>
            <img 
              src={jackLogo} 
              alt="Md. Jakaria" 
              className="relative w-10 h-10 rounded-full object-cover border border-white/20 bg-slate-900"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-xl tracking-tight text-white group-hover:text-sky-300 transition-colors">
              MD. <span className="gradient-text font-black">JAKARIA</span>
            </span>
            <span className="text-[10px] tracking-widest text-sky-400/80 uppercase font-code">
              Web Developer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-slate-900/40 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/resume"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-sky-300 border border-sky-500/40 hover:bg-sky-500/10 hover:border-sky-400 transition-all duration-300"
          >
            <FaFileAlt className="text-xs" />
            <span>Resume</span>
          </Link>

          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-sky-500/20 hover:shadow-sky-500/40 transition-all duration-300"
          >
            <HiSparkles className="text-sm" />
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-gray-300 hover:text-white focus:outline-none"
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="relative md:hidden mt-2 mx-4 p-5 rounded-2xl bg-[#080c14]/80 border border-white/15 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-3 rounded-xl text-base font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <Link
                to="/resume"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-sky-300 border border-sky-500/40 bg-sky-500/10"
              >
                <FaFileAlt />
                <span>View Resume / CV</span>
              </Link>
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, '/#contact')}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500"
              >
                <HiSparkles />
                <span>Let's Talk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

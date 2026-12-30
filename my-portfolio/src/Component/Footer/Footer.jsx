import React from 'react'
import { FaGithub, FaLinkedinIn, FaFacebookF, FaArrowUp, FaHeart } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import jackLogo from '../../assets/jacklogo.png'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navLinks = [
    { name: 'Home', href: '/#hero' },
    { name: 'About', href: '/#about' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Education', href: '/#education' },
    { name: 'Contact', href: '/#contact' },
  ]

  return (
    <footer className="w-full mt-24 border-t border-white/10 bg-[#050811] relative overflow-hidden z-20 print:hidden">
      {/* Ambient background light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-28 bg-gradient-to-b from-blue-500/10 via-sky-500/5 to-transparent pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative">
        {/* Main Footer Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Brand Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={jackLogo}
                alt="Md. Jakaria"
                className="w-12 h-12 rounded-full object-cover border border-white/20 bg-slate-900 shadow-lg shadow-sky-500/20"
              />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl text-white">
                MD. <span className="gradient-text">JAKARIA</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Frontend & Full Stack Developer · CSE Undergrad
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2 text-sm text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-sky-300 transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials & Scroll to Top */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/jakariawb"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 text-gray-300 hover:text-white hover:border-white/30 flex items-center justify-center transition-all"
              title="GitHub"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/ja-jakaria-242b45366/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 text-gray-300 hover:text-sky-400 hover:border-sky-400/30 flex items-center justify-center transition-all"
              title="LinkedIn"
            >
              <FaLinkedinIn size={16} />
            </a>
            <a
              href="https://www.facebook.com/md.jakaria.119799"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400/30 flex items-center justify-center transition-all"
              title="Facebook"
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href="mailto:jakariaja043@gmail.com"
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/30 flex items-center justify-center transition-all"
              title="Email"
            >
              <MdEmail size={18} />
            </a>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/20 hover:scale-105 active:scale-95 transition-all ml-1"
              title="Back to Top"
            >
              <FaArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Md. Jakaria. All rights reserved.
          </p>
          <p className="flex items-center justify-center gap-1.5">
            Designed & Crafted with <FaHeart className="text-rose-500 text-[10px]" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

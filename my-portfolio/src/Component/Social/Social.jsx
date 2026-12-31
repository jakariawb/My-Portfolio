import React, { useState } from 'react'
import { FaFacebookF, FaGithub, FaLinkedinIn, FaDownload, FaCheck } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

export default function Social({ showResumeBtn = true, className = "" }) {
  const [copied, setCopied] = useState(false)
  const email = "jakariaja043@gmail.com"

  const handleCopyEmail = (e) => {
    e.preventDefault()
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/jakariawb",
      icon: <FaGithub size={20} />,
      color: "hover:text-white hover:border-white/40 hover:bg-white/10 hover:shadow-cyan-500/20",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ja-jakaria-242b45366/",
      icon: <FaLinkedinIn size={20} />,
      color: "hover:text-sky-400 hover:border-sky-400/40 hover:bg-sky-500/10 hover:shadow-sky-500/20",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/md.jakaria.119799",
      icon: <FaFacebookF size={20} />,
      color: "hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-500/10 hover:shadow-blue-500/20",
    },
    {
      name: copied ? "Copied Email!" : "Copy Email",
      href: `mailto:${email}`,
      onClick: handleCopyEmail,
      icon: copied ? <FaCheck size={18} className="text-emerald-400" /> : <MdEmail size={22} />,
      color: "hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:shadow-cyan-500/20",
    },
  ]

  return (
    <div className={`flex flex-col sm:flex-row items-center justify-center gap-5 ${className}`}>
      {/* Social Links */}
      <div className="flex items-center gap-3">
        {socials.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            onClick={item.onClick}
            target={item.onClick ? undefined : "_blank"}
            rel={item.onClick ? undefined : "noopener noreferrer"}
            title={item.name}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900/80 border border-white/10 text-gray-300 transition-all duration-300 shadow-md ${item.color} transform hover:-translate-y-1 hover:shadow-lg`}
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Resume CTA */}
      {showResumeBtn && (
        <a
          href="/resume.pdf"
          download="Md_Jakaria_Jomaddar_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm font-semibold tracking-wide text-sky-300 bg-sky-950/40 border border-sky-500/30 hover:border-sky-400 hover:bg-sky-500/20 transition-all duration-300 shadow-lg shadow-sky-500/10 hover:shadow-sky-500/20 transform hover:-translate-y-0.5"
        >
          <FaDownload className="text-sky-400 group-hover:translate-y-0.5 transition-transform" />
          <span>Download CV</span>
        </a>
      )}
    </div>
  )
}

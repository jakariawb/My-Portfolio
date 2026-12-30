import React, { useState } from 'react'
import { motion } from 'motion/react'
import { MdEmail, MdLocationOn, MdSend, MdCheckCircle } from 'react-icons/md'
import { FaLinkedinIn, FaGithub, FaFacebookF, FaCopy, FaCheck } from 'react-icons/fa'
import { FiClock, FiMessageSquare } from 'react-icons/fi'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const email = "jakariaja043@gmail.com"

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Form submission action - construct mailto with sanitized parameters
    setTimeout(() => {
      const subject = encodeURIComponent(formData.subject || `Portfolio Contact from ${formData.name}`)
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`

      setIsSubmitting(false)
      setStatus({
        type: 'success',
        message: 'Your message draft was created! An email client will open to send it directly to Jakaria.'
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 600)
  }

  return (
    <section id="contact" className="py-24 relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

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
            Let's Connect
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            Have a project in mind, a question, or a job opportunity? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Cards & Info */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl">
              <h3 className="text-2xl font-bold font-heading text-white mb-2">
                Let's talk about your next project
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                I'm currently available for full-time frontend roles, MERN stack internships, and freelance projects. Let's build something exceptional together!
              </p>

              <div className="space-y-4">
                {/* Email Item with Copy */}
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-white/5 flex items-center justify-between group hover:border-sky-500/30 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                      <MdEmail size={22} />
                    </div>
                    <div>
                      <span className="text-[11px] text-gray-400 uppercase tracking-wider block font-code">Email Address</span>
                      <a href={`mailto:${email}`} className="text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300 transition-colors break-all">
                        {email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-gray-300 hover:text-white transition-all shrink-0 ml-2"
                    title="Copy Email"
                  >
                    {copied ? <FaCheck className="text-emerald-400" size={14} /> : <FaCopy size={14} />}
                  </button>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-white/5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <MdLocationOn size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase tracking-wider block font-code">Location</span>
                    <span className="text-sm font-semibold text-white">Dhaka, Bangladesh</span>
                  </div>
                </div>

                {/* Availability */}
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-white/5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <FiClock size={20} />
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-400 uppercase tracking-wider block font-code">Availability</span>
                    <span className="text-sm font-semibold text-emerald-400">Open to New Opportunities</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block mb-3 font-code">
                  Connect on Social Media
                </span>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/jakariawb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-slate-800 border border-white/10 text-gray-300 hover:text-white hover:border-white/30 hover:bg-slate-700 flex items-center justify-center transition-all"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ja-jakaria-242b45366/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-slate-800 border border-white/10 text-gray-300 hover:text-sky-400 hover:border-sky-400/30 hover:bg-slate-700 flex items-center justify-center transition-all"
                  >
                    <FaLinkedinIn size={18} />
                  </a>
                  <a
                    href="https://www.facebook.com/md.jakaria.119799"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-slate-800 border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400/30 hover:bg-slate-700 flex items-center justify-center transition-all"
                  >
                    <FaFacebookF size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: 20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: false, amount: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <FiMessageSquare className="text-sky-400 text-xl" />
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                  Send Me a Message
                </h3>
              </div>

              {status && (
                <div className={`p-4 rounded-2xl mb-6 flex items-start gap-3 ${
                  status.type === 'success' 
                    ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-200' 
                    : 'bg-rose-950/60 border border-rose-500/40 text-rose-200'
                }`}>
                  <MdCheckCircle className="text-xl mt-0.5 shrink-0" />
                  <p className="text-xs sm:text-sm">{status.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-code">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-code">
                      Your Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-code">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry, collaboration, or job opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 font-code">
                    Your Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, or requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-2xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-sky-500/25 transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                >
                  <MdSend className="text-base" />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import Navbar from '../Home/Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#080c14] text-gray-100 flex flex-col justify-between selection:bg-sky-500/30 selection:text-sky-200 relative overflow-x-clip">
      {/* Ambient background decoration */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0"></div>
      
      {/* Fixed Sticky Top Navbar */}
      <Navbar />

      {/* Main Content Area with padding top to account for fixed navbar */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24 print:pt-0 print:max-w-none print:px-0">
        <Outlet />
      </main>

      {/* Full Width Footer */}
      <Footer />
    </div>
  )
}

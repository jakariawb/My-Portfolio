import React from 'react'
import { createBrowserRouter } from "react-router-dom"
import Layout from '../layout/Layout'
import Home from '../Home/Home/Home'
import AboutMe from '../Home/About/AboutMe'
import Skills from '../Home/Skills/Skills'
import Projects from '../Home/Projects/Projects'
import Education from '../Home/Education/Education'
import Contact from '../Home/Contact/Contact'
import Resume from '../Home/Resume/Resume'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/aboutMe',
        Component: AboutMe,
      },
      {
        path: '/skills',
        Component: Skills,
      },
      {
        path: '/projects',
        Component: Projects,
      },
      {
        path: '/education',
        Component: Education,
      },
      {
        path: '/contact',
        Component: Contact,
      },
      {
        path: '/resume',
        Component: Resume,
      },
      {
        path: '/cv',
        Component: Resume,
      },
    ],
  },
])

export default router

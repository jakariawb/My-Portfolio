# Md. Jakaria — Modern Developer Portfolio

A modern, responsive personal portfolio website for **Md. Jakaria**, Frontend & Full Stack (MERN) Web Developer and Computer Science & Engineering (CSE) student. Built with React 19, Tailwind CSS v4, DaisyUI, Motion, and Vite.

---

## 🚀 Live Demo & Highlights

- **Live URL**: [jha-west1.surge.sh](https://jha-west1.surge.sh) (WalletPay live deployment)
- **GitHub**: [github.com/jakariawb](https://github.com/jakariawb)
- **LinkedIn**: [linkedin.com/in/ja-jakaria-242b45366](https://www.linkedin.com/in/ja-jakaria-242b45366/)
- **Contact Email**: `jakariaja043@gmail.com`

---

## ✨ Features

- **Cyber-Modern Aesthetic**: Deep slate dark theme with ambient glow accents, glassmorphic panels, and gradient typography.
- **Sticky Glassmorphic Navigation**: Seamless navigation with smooth scroll links (`#hero`, `#about`, `#skills`, `#projects`, `#education`, `#contact`) and mobile drawer menu.
- **Interactive Hero Section**:
  - Availability pill with live pulsing beacon.
  - Quick action buttons: "View Projects", "Download CV", and "Contact Me".
  - Floating tech chips (React 19, Tailwind v4, Node.js) with smooth floating animations.
  - Direct social link badges (GitHub, LinkedIn, Facebook, and 1-click copy email).
- **About Me**: Narrative spotlighting CSE education, development philosophy, and core engineering strengths.
- **Dynamic Skills & Technologies**:
  - Filterable tabs: *All Technologies*, *Frontend*, *Backend & Database*, *Tools & Workflow*.
  - Skill level tags and progress indicators.
- **Proficiency Breakdown**: Analytical competency bars across frontend, state management, REST APIs, databases, and security.
- **Featured Projects Showcase**:
  - **WalletPay (FinTech Money Transaction System)**: Full-stack digital wallet inspired by bKash/Nagad.
  - **Book Management & Library System**: Full-stack library platform with CRUD and Firebase/JWT authentication.
  - **TechNexus (Gadget Showcase)**: Modern responsive e-commerce interface with state-driven cart.
  - Interactive "Details & Features" modal showcasing architecture, key features, and source repositories.
- **Education & Experience Timeline**: Detailed timeline covering B.Sc. in CSE, coursework, self-directed projects, and open-source milestones.
- **Interactive Contact Section**:
  - Contact information card with direct 1-click email copy.
  - Working message form with client-side validation and automated mail draft dispatcher.
- **Footer**: Brand signature, fast links, social channels, and smooth "Back to Top" trigger.
- **Downloadable Resume**: Accessible directly at `/resume.pdf`.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [DaisyUI 5](https://daisyui.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Animations**: [Motion](https://motion.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Tooling & Bundler**: [Vite 8](https://vitejs.dev/) with Rolldown Babel React Compiler
- **Linter**: [Oxlint](https://oxc.rs/)

---

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Lint Codebase
```bash
npm run lint
```

---

## 📁 Project Structure

```
my-portfolio/
├── public/
│   ├── resume.pdf                # Downloadable CV / Resume
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                   # Profile photos, logos, project graphics
│   ├── Component/
│   │   ├── Footer/
│   │   │   └── Footer.jsx        # Footer with back-to-top and social links
│   │   ├── Home/
│   │   │   ├── About/AboutMe.jsx # About Me section & stats
│   │   │   ├── Contact/Contact.jsx# Interactive Contact Form & quick copy
│   │   │   ├── Education/        # Education & Experience Timeline
│   │   │   ├── Home/Home.jsx     # Master Hero & Home section
│   │   │   ├── Navbar/Navbar.jsx # Sticky Glassmorphic Header & Mobile Menu
│   │   │   ├── ProgressBar/      # Proficiency Breakdown Bars
│   │   │   ├── Projects/         # Featured Projects Grid & Detail Modal
│   │   │   └── Skills/Skills.jsx # Filterable Technical Skills Grid
│   │   ├── layout/Layout.jsx     # Global Page Wrapper
│   │   ├── Route/Router.jsx      # React Router definition
│   │   └── Social/Social.jsx     # Reusable Social Buttons & Resume CTA
│   ├── index.css                 # Tailwind v4 imports, glass panels & animations
│   ├── main.jsx                  # Application entry point
│   └── App.jsx
├── index.html                    # SEO metadata, title, and Google Fonts
└── package.json
```

---

## 🌐 Deployment

You can deploy the contents of the `dist/` directory after running `npm run build` to:
- **Vercel**: Run `vercel` or connect your GitHub repository.
- **Netlify**: Connect GitHub or drag-and-drop the `dist` folder.
- **Surge**: Run `npx surge dist`

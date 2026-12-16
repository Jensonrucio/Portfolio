import { useState, useEffect, useRef } from 'react'
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  Database,
  Github,
  Globe,
  GraduationCap,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  Moon,
  Send,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Users,
  X,
} from 'lucide-react'

import userManualIMG from './assets/project/User_Manual.png'
import studyBuddyImg from './assets/project/student-assistant.png'
import cert1 from './assets/python_essentials_1.jpg'
import cert2 from './assets/Python_Essentials_2.jpg'
import cert3 from './assets/introduction_to_modern_ai.jpg'
import cert4 from './assets/gen_ai_prompting.png'
import heroImg from './assets/my-image.png'
import cartoonImg from './assets/my-cartoon-pic.png'
import './design.css'

/* ==========================================================================
   DESIGN BRAND ICONS (FIGMA, CANVA, ADOBE PHOTOSHOP)
   ========================================================================== */

function FigmaIcon({ size = 21, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M8.5 2.5h3.5v7H8.5a3.5 3.5 0 0 1 0-7Z" fill="#F24E1E" />
      <path d="M12 2.5h3.5a3.5 3.5 0 1 1 0 7H12v-7Z" fill="#FF7262" />
      <path d="M15.5 9.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" fill="#1ABCFE" />
      <path d="M8.5 9.5H12v7H8.5a3.5 3.5 0 0 1 0-7Z" fill="#A259FF" />
      <path d="M8.5 16.5H12v2.25a3.25 3.25 0 1 1-6.5 0 3 3 0 0 1 3-2.25Z" fill="#0ACF83" />
    </svg>
  )
}

function CanvaIcon({ size = 21, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="55%" stopColor="#5A32FA" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
      <path
        d="M15.7 14.4c-.7.9-1.8 1.5-3.1 1.5-2.2 0-3.8-1.7-3.8-3.9s1.6-3.9 3.8-3.9c1.2 0 2.3.5 3 1.4"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PhotoshopIcon({ size = 21, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36" />
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="4.5"
        stroke="#31A8FF"
        strokeWidth="1.4"
      />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#31A8FF"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Ps
      </text>
    </svg>
  )
}

/* ==========================================================================
   PORTFOLIO DATA
   ========================================================================== */

const navigation = [
  { name: 'About', link: '#about', icon: Users },
  { name: 'Experience', link: '#experience', icon: BriefcaseBusiness },
  { name: 'Certifications', link: '#certifications', icon: Award },
  { name: 'Education', link: '#education', icon: GraduationCap },
  { name: 'My Projects', link: '#work', icon: Code2 },
  { name: 'Tech Stack', link: '#stack', icon: Terminal },
]

const projects = [
  {
    id: 'study-buddy',
    number: '01',
    title: 'Study Buddy',
    category: 'Mobile & Web (Flutter)',
    badge: 'STUDENT COMPANION',
    description:
      'A student-focused study companion app built with Flutter and Dart that helps students track their study journey and uses AI to auto-generate quizzes directly from their notes.',
    tech: ['Flutter', 'Dart', 'UI/UX'],
    image: studyBuddyImg,
    link: 'https://github.com/Jensonrucio/flutter_project_student_asisstant.git',
  },
  {
    id: 'barangay-online-services',
    number: '02',
    title: 'Barangay Online Services',
    category: 'Web Application',
    badge: 'COMMUNITY PORTAL',
    description:
      'An online application portal where residents can conveniently request barangay documents.',
    tech: ['React', 'Tailwind CSS', 'PHP', 'MySQL'],
    image: null,
    link: 'https://github.com/',
  },
  {
    id: 'wcc-user-manual',
    number: '03',
    title: 'WCC - User Manual',
    category: 'Equipment Borrowing and Tracking Return System — User Manual',
    badge: 'SYSARCH DOCUMENTATION',
    description:
      'Minimalist user manual cover design for the Equipment Borrowing and Tracking Return System created for a WCC SysArch project.',
    tech: ['Canva'],
    image: userManualIMG,
    link: 'https://canva.link/250flstmfeqmzye',
  },
]

const techStackCategories = [
  {
    category: 'Web & Frontend',
    items: [
      { name: 'HTML & CSS', role: 'Markup & Styling', icon: Globe },
      { name: 'JavaScript', role: 'Web Interactivity', icon: Code2 },
      { name: 'React', role: 'Frontend Library', icon: Code2 },
      { name: 'Tailwind CSS', role: 'Utility Styling', icon: Terminal },
    ],
  },
  {
    category: 'Mobile & Backend',
    items: [
      { name: 'Flutter & Dart', role: 'Cross-Platform Mobile', icon: Smartphone },
      { name: 'PHP & MySQL', role: 'Backend & Database', icon: Database },
      { name: 'Python', role: 'Programming & Scripting', icon: Terminal },
    ],
  },
  {
    category: 'Version Control',
    items: [
      { name: 'Git & GitHub', role: 'Source Control & Hosting', icon: Github },
    ],
  },
  {
    category: 'Design & UI/UX',
    items: [
      { name: 'Figma', role: 'UI/UX & Prototyping', icon: FigmaIcon },
      { name: 'Canva', role: 'Visual Graphics', icon: CanvaIcon },
      { name: 'Adobe Photoshop', role: 'Image Editing', icon: PhotoshopIcon },
    ],
  },
]

const certifications = [
  {
    id: 1,
    image: cert1,
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy · 2025',
    description: 'Foundational Python programming concepts and skills.',
  },
  {
    id: 2,
    image: cert2,
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy · 2025',
    description: 'Intermediate Python programming, OOP, and modules.',
  },
  {
    id: 3,
    image: cert3,
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy · 2026',
    description: 'Overview of modern artificial intelligence concepts.',
  },
  {
    id: 4,
    image: cert4,
    title: 'Generative AI Prompting',
    issuer: 'Global Reciprocal Colleges · 2026',
    description: 'Techniques for effective prompting in generative AI.',
  },
]

/* ==========================================================================
   COMPONENTS
   ========================================================================== */

function Sidebar({ menuOpen, setMenuOpen }) {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const changeTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a
          href="#home"
          className="sidebar-logo"
          onClick={() => setMenuOpen(false)}
        >
          Jenson Rucio<span>.</span>
        </a>

        <div className="sidebar-section">
          <span className="sidebar-label">NAVIGATION</span>

          <nav className="sidebar-nav">
            {navigation.map(({ name, link, icon: Icon }) => (
              <a
                href={link}
                key={name}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={15} />
                <span>{name}</span>
                <ChevronRight size={13} className="nav-arrow" />
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-theme">
            <button type="button" onClick={changeTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <span>{theme === 'dark' ? 'Dark appearance' : 'Light appearance'}</span>
          </div>

          <div className="sidebar-contact">
            <p>Open to opportunities. Contact me at:</p>

            <a href="mailto:jensonrucio032605@gmail.com">
              <Mail size={15} />
              <span>jensonrucio032605@gmail.com</span>
            </a>
          </div>

          <div className="sidebar-footer">
            <span>© {new Date().getFullYear()} Jenson Rucio</span>
            <span>Built with React</span>
          </div>
        </div>
      </aside>
    </>
  )
}

function SectionHeading({ number, label, title }) {
  return (
    <div className="section-heading">
      <div className="section-heading-top">
        <span className="mono-text">{number}</span>
        <span>{label}</span>
      </div>

      <h2>{title}</h2>
    </div>
  )
}

function AIContact() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hi! I'm Jenson's portfolio assistant. Ask me about projects, skills, education, or contact information.",
    },
  ])
  const endRef = useRef(null)

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const getResponse = (question) => {
    const q = question.toLowerCase()

    if (q.includes('skill') || q.includes('stack')) {
      return 'Jenson works with React, HTML5, JavaScript, Tailwind CSS, Flutter, Dart, PHP, MySQL, Python, Git, Figma, Canva, and Adobe Photoshop.'
    }

    if (q.includes('project') || q.includes('work')) {
      return 'Featured projects include Study Buddy, Barangay Online Services, and WCC - User Manual.'
    }

    if (q.includes('school') || q.includes('education')) {
      return 'Currently Jenson is pursuing a Bachelor of Science in Information Technology at Global Reciprocal Colleges (2023–Present). A graduate of Tinajeros National High School, Malabon City (2017–2023). Passionate about technology, programming, and continuously developing skills in software and web development.'
    }

    if (q.includes('contact') || q.includes('email')) {
      return 'Let’s connect for work, collabs, or a quick chat: jensonrucio032605@gmail.com'
    }

    if (q.includes('experience') || q.includes('background')) {
      return 'Jenson is developing practical skills through academic projects and independent software development.'
    }

    return 'Thanks for your question! You can ask me about Jenson’s projects, skills, experience, education, or contact information.'
  }

  const sendMessage = (e) => {
    e.preventDefault()

    if (!message.trim()) return

    const question = message.trim()

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: question },
      { sender: 'ai', text: getResponse(question) },
    ])

    setMessage('')
  }

  return (
    <>
      <button
        type="button"
        className="ai-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Open AI assistant"
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{open ? 'Close' : 'Ask AI'}</span>
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar">
              <Sparkles size={18} />
            </div>

            <div>
              <h3>Portfolio Assistant</h3>
              <span>Here to help you</span>
            </div>

            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${item.sender}`}
              >
                {item.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask something..."
            />

            <button type="submit" aria-label="Send message">
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}

/* ==========================================================================
   MAIN APP
   ========================================================================== */

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeProjectIndex, setActiveProjectIndex] = useState(
    Math.min(1, Math.max(0, projects.length - 1))
  )
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [isCompactScreen, setIsCompactScreen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  )

  useEffect(() => {
    const handleResize = () => {
      const compact = window.innerWidth < 1024
      setIsCompactScreen(compact)
      setActiveProjectIndex((prev) =>
        Math.min(prev, Math.max(0, projects.length - 1))
      )
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null)
        setSelectedProject(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openCertificate = (cert) => {
    setSelectedProject(null)
    setSelectedCert(cert)
  }

  const openProject = (project) => {
    if (!project.image) return
    setSelectedCert(null)
    setSelectedProject(project)
  }

  const handleAvatarMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--mx', `${x}%`)
    e.currentTarget.style.setProperty('--my', `${y}%`)
    e.currentTarget.style.setProperty('--mask-size', '78px')
  }

  const handleAvatarLeave = (e) => {
    e.currentTarget.style.setProperty('--mask-size', '0px')
  }

  return (
    <div className="portfolio-layout">
      <Sidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="main-content">
        {/* HERO */}
        <section id="home" className="hero-section">
          <div className="hero-image-container">
            <div className="image-grid"></div>

            <div
              className="avatar-swap-wrapper"
              tabIndex={0}
              onMouseMove={handleAvatarMove}
              onMouseLeave={handleAvatarLeave}
              onBlur={handleAvatarLeave}
            >
              <img
                src={heroImg}
                alt="Jenson Rucio"
                className="hero-profile-image avatar-real"
              />
              <img
                src={cartoonImg}
                alt="Jenson Rucio Cartoon"
                className="hero-profile-image avatar-cartoon"
              />
            </div>
          </div>

          <div className="hero-information">
            <span className="hero-overline">
              PORTFOLIO / 2026
            </span>

            <h1>Jenson Rucio</h1>

            <p className="hero-description">
              I'm a <span className="inline-tag">
                <Code2 size={13} /> student developer
              </span> interested in building modern
              <span className="inline-tag">
                <Monitor size={13} /> web applications
              </span>
              and
              <span className="inline-tag">
                <Smartphone size={13} /> mobile apps
              </span>.
            </p>

            <p className="hero-description">
              I'm exploring different technologies and focusing on
              <span className="inline-tag">
                <Sparkles size={13} /> creative solutions
              </span>
              through software development and UI/UX.
            </p>

            <p className="hero-description">
              Right now, I'm building projects, improving my skills,
              and turning
              <span className="inline-tag">
                <Code2 size={13} /> ideas into code
              </span>
              that can solve everyday problems.
            </p>

            <div className="hero-socials">
              <a href="https://github.com/Jensonrucio" target="_blank" rel="noopener noreferrer">
                github <ArrowUpRight size={12} />
              </a>

              <a href="https://www.facebook.com/jensonrucio01/" target="_blank" rel="noopener noreferrer">
                facebook <ArrowUpRight size={12} />
              </a>

              <a href="mailto:jensonrucio032605@gmail.com">
                email <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </section>

        {/* PROFILE INFORMATION */}
        <section className="info-strip">
          <div className="info-item">
            <Code2 size={20} />
            <div>
              <strong>Web Development</strong>
              <span>AREA OF INTEREST</span>
            </div>
          </div>

          <div className="info-item">
            <Smartphone size={20} />
            <div>
              <strong>Mobile Development</strong>
              <span>AREA OF INTEREST</span>
            </div>
          </div>

          <div className="info-item">
            <Sparkles size={20} />
            <div>
              <strong>UI/UX & AI</strong>
              <span>EXPLORING</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="content-section">
          <SectionHeading
            number="01"
            label="INTRODUCTION"
            title="A little about me."
          />

          <div className="about-content">
            <div className="about-main">
              <h3>Turning curiosity into code.</h3>

              <p>
                I'm a student who enjoys exploring how technology
                can solve everyday problems. I practice by creating
                websites and applications, experimenting with
                databases, and improving the way users interact
                with digital products.
              </p>

              <p>
                My goal is to keep learning, build meaningful projects,
                and grow into a well-rounded developer. I'm also
                interested in visual design, creative problem-solving,
                and UI/UX.
              </p>
            </div>

            <div className="about-details">
              <div>
                <span>FOCUS</span>
                <strong>Web & Mobile Development</strong>
              </div>

              <div>
                <span>INTERESTS</span>
                <strong>UI/UX · Databases · AI</strong>
              </div>

              <div>
                <span>APPROACH</span>
                <strong>Learn · Build · Improve</strong>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>Philippines</strong>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="content-section">
          <SectionHeading
            number="02"
            label="MY JOURNEY"
            title="Experience."
          />

          <div className="experience-list">
            <article className="experience-item">
              <span className="experience-date">PRESENT</span>

              <div>
                <h3>Student Developer</h3>
                <span>Academic and Personal Projects</span>

                <p>
                  Learning software development by building web
                  and mobile applications, practicing UI design,
                  and exploring databases.
                </p>
              </div>
            </article>

            <article className="experience-item">
              <span className="experience-date">ONGOING</span>

              <div>
                <h3>Frontend & Mobile Development</h3>
                <span>Independent Practice</span>

                <p>
                  Developing practical skills in React, Tailwind CSS,
                  Flutter, responsive layouts, and application workflows.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="content-section">
          <SectionHeading
            number="03"
            label="LEARNING & GROWTH"
            title="Certifications."
          />

          <div className="simple-grid">
            {certifications.map((cert) => (
              <article className="minimal-card" key={cert.id}>
                <Award size={22} />
                <h3>{cert.title}</h3>
                <span>{cert.issuer}</span>
                <p>{cert.description}</p>

                <button
                  type="button"
                  className="certificate-trigger"
                  onClick={() => openCertificate(cert)}
                  aria-label={`View ${cert.title} certificate`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} Certificate`}
                    className="certificate-image"
                  />
                  <span className="cert-view-hint">Click to view certificate</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="content-section">
          <SectionHeading
            number="04"
            label="ACADEMIC BACKGROUND"
            title="Education."
          />

          <div className="education-item">
            <div>
              <span>COLLEGE EDUCATION</span>
              <h3>Global Reciprocal Colleges</h3>
              <p>Bachelor of Science in Information Technology</p>
              <small>GRC Building, 454, 1400 Rizal Avenue Ext, Grace Park East, Caloocan, Metro Manila, Philippines</small>
            </div>
            <span className="education-status">2023 - PRESENT</span>
          </div>

          <div className="education-item">
            <div>
              <span>SENIOR HIGH SCHOOL</span>
              <h3>Tinajeros National High School</h3>
              <p>Technical-Vocational-Livelihood (TVL)</p>
              <small>B. Rivera St, Malabon, Metro Manila, Philippines</small>
            </div>
            <span className="education-status">2017 - 2023</span>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="work" className="content-section">
          <div className="archive-header-row">
            <SectionHeading
              number="05"
              label="PROJECTS ARCHIVE"
              title="Things I've built."
            />

            <button
              type="button"
              className="all-projects-link"
              onClick={() => setShowAllProjects((prev) => !prev)}
            >
              {showAllProjects ? 'FANNED VIEW' : 'ALL PROJECTS'} <ArrowUpRight size={14} />
            </button>
          </div>

          {showAllProjects ? (
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${project.image ? 'project-card-clickable' : ''}`}
                  key={project.id ?? `${project.number}-${index}`}
                  onClick={() => openProject(project)}
                >
                  <div className="project-card-top">
                    <span>{project.number} / PROJECT</span>

                    {!isCompactScreen && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} link`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowUpRight size={19} />
                      </a>
                    )}
                  </div>

                  {project.image && (
                    <div className="project-showcase-box">
                      <div className="project-device-frame">
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          className="project-device-screen"
                        />
                      </div>
                    </div>
                  )}

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  {isCompactScreen && (
                    <div className="fanned-card-actions">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fanned-action-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Open Link <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="fanned-projects-stage">
              {projects.map((project, index) => {
                const offset = index - activeProjectIndex
                const absOffset = Math.abs(offset)
                const isActive = isCompactScreen ? true : offset === 0
                const isHidden = isCompactScreen ? false : absOffset > 1

                const cardStyle = isCompactScreen
                  ? {
                    transform: 'none',
                    zIndex: 1,
                    opacity: 1,
                    pointerEvents: 'auto',
                    position: 'relative',
                  }
                  : {
                    transform: `translateX(${offset * 52}px) translateY(${Math.min(absOffset, 2) * 12}px) rotate(${offset * 5}deg) scale(${Math.max(0.86, 1 - Math.min(absOffset, 2) * 0.06)})`,
                    zIndex: 10 - absOffset,
                    opacity: isHidden ? 0 : isActive ? 1 : 0.72,
                    pointerEvents: isHidden ? 'none' : 'auto',
                    position: isHidden ? 'absolute' : 'relative',
                  }

                return (
                  <article
                    key={project.id ?? `${project.number}-${index}`}
                    className={`fanned-project-card ${isActive ? 'is-active' : 'is-side'}`}
                    style={cardStyle}
                    onClick={() => {
                      if (!isCompactScreen && !isActive) {
                        setActiveProjectIndex(index)
                      } else {
                        openProject(project)
                      }
                    }}
                  >
                    <div className="fanned-card-badges">
                      <span className="fanned-pill-light">
                        {project.number} · {project.badge || project.category}
                      </span>
                    </div>

                    {isCompactScreen && project.image && (
                      <div className="project-showcase-box">
                        <div className="project-device-frame">
                          <img
                            src={project.image}
                            alt={`${project.title} project preview`}
                            className="project-device-screen"
                          />
                        </div>
                      </div>
                    )}

                    <div className="fanned-card-head">
                      {!isCompactScreen && (
                        project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="fanned-project-icon"
                          />
                        ) : (
                          <div className="fanned-project-icon-fallback">
                            <Code2 size={22} />
                          </div>
                        )
                      )}

                      <div className="fanned-card-title-group">
                        <h3 className="fanned-project-title">{project.title}</h3>
                        <span className="fanned-card-sub">{project.category}</span>
                      </div>
                    </div>

                    <p className="fanned-card-desc">{project.description}</p>

                    <div className="fanned-card-tech">
                      {project.tech.map((tech) => (
                        <span key={tech} className="fanned-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="fanned-card-actions">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fanned-action-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Open Link <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* TECH STACK */}
        <section id="stack" className="content-section">
          <SectionHeading
            number="06"
            label="TOOLS & TECHNOLOGIES"
            title="Tech stack."
          />

          <div className="stack-categories">
            {techStackCategories.map(({ category, items }) => (
              <div className="stack-category-group" key={category}>
                <h3 className="stack-category-title">{category}</h3>

                <div className="stack-grid">
                  {items.map(({ name, role, icon: Icon }) => (
                    <div className="stack-item" key={name}>
                      <Icon size={21} />

                      <div>
                        <h4>{name}</h4>
                        <span>{role}</span>
                      </div>

                      <ArrowUpRight size={15} className="stack-arrow" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="main-footer">
          <span>© {new Date().getFullYear()} Jenson Rucio</span>
          <span>Built with React</span>
        </footer>
      </main>

      <AIContact />

      {/* CERTIFICATE MODAL (PICTURE ONLY) */}
      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
            >
              <X size={18} />
            </button>

            <img
              src={selectedCert.image}
              alt="Certificate"
              className="cert-modal-image"
            />
          </div>
        </div>
      )}

      {/* PROJECT ARCHIVE MODAL (PICTURE ONLY) */}
      {selectedProject && selectedProject.image && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Project preview"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
            >
              <X size={18} />
            </button>

            <img
              src={selectedProject.image}
              alt="Project preview"
              className="cert-modal-image"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
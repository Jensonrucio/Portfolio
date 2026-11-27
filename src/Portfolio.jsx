
import { useState } from 'react'
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, ExternalLink, MessageCircle, Send, Sparkles,
  GraduationCap, Award, Terminal, Database,
  Smartphone, Globe, BriefcaseBusiness, Monitor,
  Sun, Moon, Users, ShoppingBag, BookOpen, Laptop,
  MessageSquare, ChevronRight
} from 'lucide-react'

import heroImg from './assets/my-image.png'
import './design.css'

const navigation = [
  { name: 'About', link: '#about', icon: Users },
  { name: 'Experience', link: '#experience', icon: BriefcaseBusiness },
  { name: 'Certifications', link: '#certifications', icon: Award },
  { name: 'Education', link: '#education', icon: GraduationCap },
  { name: 'My Projects', link: '#work', icon: Code2 },
  { name: 'Tech Stack', link: '#stack', icon: Terminal },
  { name: 'Contact', link: '#contact', icon: Mail }
]

const projects = [
  {
    number: '01',
    title: 'Student Assistant App',
    category: 'Mobile Application',
    description:
      'A student-focused application designed to make learning resources and academic tasks easier to access.',
    tech: ['Flutter', 'Dart', 'UI/UX'],
    link: 'https://github.com/'
  },
  {
    number: '02',
    title: 'Barangay Online Services',
    category: 'Web Application',
    description:
      'An online application portal where residents can conveniently request barangay documents.',
    tech: ['React', 'Tailwind CSS', 'PHP', 'MySQL'],
    link: 'https://github.com/'
  },
  {
    number: '03',
    title: 'Student Performance Analysis',
    category: 'Machine Learning',
    description:
      'A machine learning project that explores student performance using supervised and unsupervised learning.',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    link: 'https://github.com/'
  }
]

const technologies = [
  { name: 'HTML & CSS', category: 'Web Development', icon: Globe },
  { name: 'JavaScript', category: 'Programming', icon: Code2 },
  { name: 'React', category: 'Frontend', icon: Code2 },
  { name: 'Tailwind CSS', category: 'Styling', icon: Terminal },
  { name: 'Flutter & Dart', category: 'Mobile Development', icon: Smartphone },
  { name: 'PHP & MySQL', category: 'Backend & Database', icon: Database },
  { name: 'Python', category: 'Programming', icon: Terminal },
  { name: 'Git & GitHub', category: 'Version Control', icon: Github }
]

function Sidebar({ menuOpen, setMenuOpen }) {
  const [theme, setTheme] = useState('dark')

  const changeTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
  }

  return (
    <>
      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

        <a href="#home" className="sidebar-logo">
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

        <div className="sidebar-section sidebar-shortcuts">
          <span className="sidebar-label">QUICK LINKS</span>

          <a href="#work">
            <ShoppingBag size={15} />
            <span>My Work</span>
          </a>

          <a href="#stack">
            <Laptop size={15} />
            <span>Technologies</span>
          </a>

          <a href="#contact">
            <MessageSquare size={15} />
            <span>Let's Connect</span>
          </a>
        </div>

        <div className="sidebar-bottom">

          <div className="sidebar-theme">
            <button onClick={changeTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <span>{theme === 'dark' ? 'Dark appearance' : 'Light appearance'}</span>
          </div>

          <div className="sidebar-contact">
            <p>For work, collaborations & everything else, reach me at</p>

            <a href="mailto:jensonrucio032605@gmail.com">
              <Mail size={15} />
              <span>jensonrucio032605@gmai</span>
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
      text: "Hi! I'm Jenson's portfolio assistant. Ask me about projects, skills, education, or contact information."
    }
  ])

  const getResponse = (question) => {
    const q = question.toLowerCase()

    if (q.includes('skill') || q.includes('stack')) {
      return 'Jenson works with React, JavaScript, Tailwind CSS, Flutter, Dart, PHP, MySQL, Python, and Git.'
    }

    if (q.includes('project') || q.includes('work')) {
      return 'Featured projects include Student Assistant App, Barangay Online Services, and Student Performance Analysis.'
    }

    if (q.includes('school') || q.includes('education')) {
      return 'Please check the Education section for Jenson’s academic background.'
    }

    if (q.includes('contact') || q.includes('email')) {
      return 'You can reach Jenson through the email address in the Contact section.'
    }

    if (q.includes('experience')) {
      return 'Jenson is developing practical skills through academic projects and independent software development.'
    }

    return 'Thanks for your question! You can ask me about Jenson’s projects, skills, experience, education, or contact information.'
  }

  const sendMessage = (e) => {
    e.preventDefault()

    if (!message.trim()) return

    const question = message.trim()

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: question },
      { sender: 'ai', text: getResponse(question) }
    ])

    setMessage('')
  }

  return (
    <>
      <button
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

            <button onClick={() => setOpen(false)}>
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
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              value={message}
              onChange={e => setMessage(e.target.value)}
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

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

            <img
              src={heroImg}
              alt="Jenson Rucio"
              className="hero-profile-image"
            />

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
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                github <ArrowUpRight size={12} />
              </a>

              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                facebook <ArrowUpRight size={12} />
              </a>

              <a href="https://mail.google.com/mail/u/0/#inbox">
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

            {[1, 2].map(number => (
              <article className="minimal-card" key={number}>
                <Award size={22} />

                <h3>Add Your Certification {number}</h3>

                <span>Issuing Organization · Year</span>

                <p>
                  Add your certification name, training provider,
                  and date earned here.
                </p>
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
            <GraduationCap size={27} />

            <div>
              <span>CURRENT EDUCATION</span>
              <h3>Global Reciprocal Colleges</h3>
              <p>Bachelor of Science in Information Technology</p>
              <small>Caloocan, Philippines · 2020 - present</small>
            </div>

            <span className="education-status">PRESENT</span>
          </div>

        </section>

        {/* PROJECTS */}
        <section id="work" className="content-section">

          <SectionHeading
            number="05"
            label="SELECTED PROJECTS"
            title="Things I've built."
          />

          <div className="projects-grid">

            {projects.map(project => (
              <article className="project-card" key={project.number}>

                <div className="project-card-top">
                  <span>{project.number} / PROJECT</span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </article>
            ))}

          </div>

        </section>

        {/* TECH STACK */}
        <section id="stack" className="content-section">

          <SectionHeading
            number="06"
            label="TOOLS OF THE TRADE"
            title="My tech stack."
          />

          <div className="stack-grid">

            {technologies.map(({ name, category, icon: Icon }) => (
              <div className="stack-item" key={name}>
                <Icon size={21} />

                <div>
                  <h3>{name}</h3>
                  <span>{category}</span>
                </div>

                <ArrowUpRight size={15} className="stack-arrow" />
              </div>
            ))}

          </div>

        </section>

        {/* CONTACT */}
        <section id="contact" className="content-section contact-section">

          <SectionHeading
            number="07"
            label="GET IN TOUCH"
            title="Let's connect."
          />

          <div className="contact-box">

            <div>
              <span className="hero-overline">HAVE A PROJECT IN MIND?</span>

              <h2>
                Let's build something
                <span> meaningful.</span>
              </h2>

              <p>
                I'm always interested in learning, collaborating,
                and connecting with people who enjoy creating
                useful things with technology.
              </p>
            </div>

            <a
              href="mailto:your.email@example.com"
              className="contact-button"
            >
              Send an Email <ArrowUpRight size={17} />
            </a>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="main-footer">
          <span>© {new Date().getFullYear()} Jenson Rucio</span>
          <span>DESIGNED & BUILT WITH REACT</span>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>

      </main>

      <AIContact />

    </div>
  )
}

export default App

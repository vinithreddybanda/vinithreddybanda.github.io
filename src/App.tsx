import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  ArrowUpRight, Code2, FolderKanban, Github, Instagram, Linkedin,
  Mail, MapPin, Menu, Moon, Sun, X,
} from 'lucide-react'
import { GitHubActivity } from './components/GitHubActivity'
import { GlassCard } from './components/liquid-glass/glass-card'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from './components/liquid-glass/glass-button-group'
import { sweepFrom, sweepPage, warmSweep } from './components/liquid-glass/glass-sweep'

type Theme = 'dark' | 'light'

const THEME_TURN = {
  gather: 620, hold: 1, strike: 1, snap: 440, release: 220,
  run: 2700, tight: 28, curve: 0.12, alpha: 1.1,
  brightness: 1.15, dim: 1.15, swell: 0.15, tones: 0,
  soft: 1.2, dusk: 0.09,
}
const MONO_SWEEP = ['#17191b', '#55595d', '#bfc3c7', '#f2f3f4']

const projects = [
  {
    number: '01',
    name: 'Prettify',
    kind: 'ANDROID · OPEN SOURCE',
    summary: 'An open-source music player built around dependable playback and a deliberately quiet interface.',
    href: 'https://github.com/vinithreddybanda/prettify',
  },
  {
    number: '02',
    name: 'Journal AI',
    kind: 'WEB · AI PRODUCT',
    summary: 'A private journaling experience with contextual mood analysis and a persistent personal history.',
    href: 'https://journalaiapp.vinithreddybanda.me',
  },
  {
    number: '03',
    name: 'CareSchedule',
    kind: 'FULL STACK · HEALTHCARE',
    summary: 'Role-based clinic scheduling with provider availability and conflict-aware appointment workflows.',
    href: 'https://github.com/vinithreddybanda',
  },
  {
    number: '04',
    name: 'Hearth',
    kind: 'WEB · CIVIC TECH',
    summary: 'A map-led community concept for local discovery, civic reporting and volunteering.',
    href: 'https://github.com/vinithreddybanda/hearth',
  },
]

function readTheme(): Theme {
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function StatusLine() {
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const update = () => {
      setTime(new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="status-line">
      <div className="status-inner">
        <a className="status-mark" href="#home" aria-label="Vinith Reddy Banda — home">V<span>.</span></a>
        <span className="status-time" aria-label={'Local time ' + time + ' Indian Standard Time'}>{time} IST</span>
        <span className="status-location"><MapPin size={12} strokeWidth={1.6} /> INDIA</span>
      </div>
    </div>
  )
}

function WebsiteMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className="menu-layer" data-open={open ? 'true' : 'false'} aria-hidden={!open}>
      <button className="menu-scrim" type="button" aria-label="Close menu" onClick={onClose} tabIndex={open ? 0 : -1} />
      <GlassCard surface="frosted" className="menu-panel">
        <div className="menu-grabber" aria-hidden="true" />
        <div className="menu-title-row">
          <div>
            <span className="eyebrow">NAVIGATION</span>
            <h2>Explore</h2>
          </div>
          <button className="menu-close" type="button" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>

        <nav className="menu-nav" aria-label="Website navigation">
          <div className="menu-group">
            <span className="menu-group-label">THE WEBSITE</span>
            <a href="#home" onClick={onClose}><span className="menu-icon"><Code2 /></span><span>Home</span><ArrowUpRight className="menu-arrow" /></a>
            <a href="#activity" onClick={onClose}><span className="menu-icon"><Github /></span><span>GitHub activity</span><ArrowUpRight className="menu-arrow" /></a>
            <a href="#projects" onClick={onClose}><span className="menu-icon"><FolderKanban /></span><span>Projects</span><ArrowUpRight className="menu-arrow" /></a>
          </div>

          <div className="menu-group">
            <span className="menu-group-label">CONNECT</span>
            <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer"><span className="menu-icon"><Github /></span><span>GitHub</span><ArrowUpRight className="menu-arrow" /></a>
            <a href="https://www.instagram.com/vinithreddybanda/" target="_blank" rel="noreferrer"><span className="menu-icon"><Instagram /></span><span>Instagram</span><ArrowUpRight className="menu-arrow" /></a>
            <a href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer"><span className="menu-icon"><Linkedin /></span><span>LinkedIn</span><ArrowUpRight className="menu-arrow" /></a>
            <a href="mailto:vinithreddybanda@gmail.com"><span className="menu-icon"><Mail /></span><span>Email</span><ArrowUpRight className="menu-arrow" /></a>
          </div>
        </nav>
        <div className="menu-footnote">VINITH REDDY BANDA · SOFTWARE ENGINEER</div>
      </GlassCard>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e1012' : '#f5f5f2')
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Storage can be disabled; the theme still works for this session.
    }
  }, [theme])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const button = document.querySelector<HTMLElement>('[data-theme-toggle]')
      if (!button) return
      const stopWarm = warmSweep(button, 'top')
      window.setTimeout(stopWarm, 3500)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => { node.dataset.visible = 'true' })
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ;(entry.target as HTMLElement).dataset.visible = 'true'
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const toggleTheme = (button: HTMLButtonElement) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const change = () => flushSync(() => setTheme(next))
    const played = sweepPage({
      ...sweepFrom(button, 'top'),
      colors: MONO_SWEEP,
      tune: THEME_TURN,
      work: Promise.resolve(),
      change,
    })
    if (!played) setTheme(next)
  }

  return (
    <div className="site-shell">
      <StatusLine />

      <main className="page-width">
        <section className="hero-section" id="home">
          <div className="hero-content" data-reveal>
            <h1 className="hero-name">Vinith Reddy Banda</h1>
            <p className="hero-role">SOFTWARE ENGINEER <span>·</span> ANDROID / WEB</p>

            <div className="hero-copy">
              <p>
                I build software with an eye for <strong>clarity in complexity</strong>.
                From native Android experiences to full-stack systems, I enjoy turning
                thoughtful ideas into practical, well-engineered products.
              </p>
              <p>
                I care about the details beneath the surface: dependable playback,
                deliberate interaction, and interfaces that feel natural on every device.
                Good engineering should make the difficult feel simple.
              </p>
              <p>
                Based in India, currently focused on Android and open-source work.
                Reach me through <a href="mailto:vinithreddybanda@gmail.com">email</a>,
                explore my work on <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub</a>,
                or connect on <a href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer">LinkedIn</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section activity-section" id="activity" data-reveal>
          <div className="section-heading">
            <span className="eyebrow">GITHUB ACTIVITY</span>
            <p>A year of commits, day by day.</p>
          </div>
          <div className="activity-panel">
            <GitHubActivity theme={theme} />
          </div>
        </section>

        <section className="content-section projects-section" id="projects" data-reveal>
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">SELECTED PROJECTS</span>
              <p>Things I’ve been building.</p>
            </div>
            <a className="subtle-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">
              See all <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="project-list">
            {projects.map(project => (
              <a className="project-row" key={project.number} href={project.href} target="_blank" rel="noreferrer">
                <span className="project-number">{project.number}</span>
                <span className="project-main">
                  <span className="project-name">{project.name}</span>
                  <span className="project-summary">{project.summary}</span>
                </span>
                <span className="project-kind">{project.kind}</span>
                <ArrowUpRight className="project-arrow" size={17} />
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" data-reveal>
          <div>
            <span className="eyebrow">SOMETHING WORTH BUILDING?</span>
            <h2>Let’s make it<br /><em>thoughtful.</em></h2>
            <p>I’m interested in meaningful problems, open-source collaboration and good engineering.</p>
            <a className="contact-link" href="mailto:vinithreddybanda@gmail.com">GET IN TOUCH <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-profile">
            <a className="footer-name" href="#home">Vinith Reddy Banda</a>
            <p>I share what I’m learning through the things I build.</p>
            <div className="footer-socials">
              <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.instagram.com/vinithreddybanda/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BookOpen /></a>
              <a href="mailto:vinithreddybanda@gmail.com" aria-label="Email"><Mail /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VINITH REDDY BANDA</span>
            <a href="#home">BACK TO TOP <ArrowUpRight size={12} /></a>
          </div>
        </footer>
      </main>

      <div className={'dock-shell ' + (menuOpen ? 'dock-hidden' : '')}>
        <GlassButtonGroup surface="frosted" size="lg" className="portfolio-dock" aria-label="Quick actions">
          <GlassButtonGroupItem
            data-theme-toggle
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            onClick={event => toggleTheme(event.currentTarget)}
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem asChild aria-label="GitHub" title="GitHub">
            <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer"><Github size={18} strokeWidth={1.7} /></a>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem asChild aria-label="Instagram" title="Instagram">
            <a href="https://www.instagram.com/vinithreddybanda/" target="_blank" rel="noreferrer"><Instagram size={18} strokeWidth={1.7} /></a>
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem
            data-menu-toggle
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            title="Menu"
            onClick={() => setMenuOpen(value => !value)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>

      <WebsiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

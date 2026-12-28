import { useEffect, useState, type ReactNode } from 'react'
import { Activity, ArrowUpRight, BriefcaseBusiness, Code2, Github, GraduationCap, Home, Linkedin, Mail, Music2, Palette, UserRound } from 'lucide-react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GitHubActivity } from './components/GitHubActivity'

type Theme = 'midnight' | 'silver' | 'ocean' | 'violet'

const themes: { id: Theme; label: string; color: string }[] = [
  { id: 'midnight', label: 'Midnight', color: '#17191d' },
  { id: 'silver', label: 'Silver', color: '#aeb5bf' },
  { id: 'ocean', label: 'Ocean', color: '#547f9e' },
  { id: 'violet', label: 'Violet', color: '#8874a8' },
]

const projects = [
  { name: 'Prettify', detail: 'Android · Kotlin', href: 'https://github.com/vinithreddybanda/prettify', icon: Music2 },
  { name: 'Journal AI', detail: 'Web · AI', href: 'https://github.com/vinithreddybanda', icon: Activity },
  { name: 'CareSchedule', detail: '.NET · React', href: 'https://github.com/vinithreddybanda', icon: BriefcaseBusiness },
  { name: 'Hearth', detail: 'Web · Maps', href: 'https://github.com/vinithreddybanda', icon: Code2 },
]

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return <a className="social-icon" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return themes.some(item => item.id === saved) ? saved as Theme : 'midnight'
  })
  const [themeOpen, setThemeOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return <div className="site-shell" data-theme={theme}>
    <header className="topbar">
      <a className="mark" href="#home" aria-label="Home">v.</a>
      <div className="top-actions">
        <Social href="https://github.com/vinithreddybanda" label="GitHub"><Github /></Social>
        <Social href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin /></Social>
        <Social href="mailto:vinithreddybanda@gmail.com" label="Email"><Mail /></Social>
        <div className="theme-control">
          <button className="theme-trigger" aria-label="Choose theme" aria-expanded={themeOpen} onClick={() => setThemeOpen(value => !value)}><Palette /></button>
          {themeOpen && <div className="theme-menu" role="group" aria-label="Themes">
            {themes.map(item => <button key={item.id} className="theme-option" data-selected={theme === item.id} onClick={() => { setTheme(item.id); setThemeOpen(false) }}>
              <i style={{ background: item.color }} />{item.label}
            </button>)}
          </div>}
        </div>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <span className="eyebrow">PORTFOLIO · 2026</span>
          <h1>Vinith Reddy<span>.</span></h1>
          <p>Software engineer building thoughtful digital experiences.</p>
          <div className="hero-actions">
            <GlassButton size="md" surface="frosted" icon={<ArrowUpRight />} onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Explore work</GlassButton>
            <a className="text-link" href="mailto:vinithreddybanda@gmail.com">Get in touch <ArrowUpRight /></a>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit-core">v.</div></div>
      </section>

      <section className="content-section section-wrap" id="work">
        <div className="section-heading"><span>01</span><h2>Selected work</h2></div>
        <div className="project-list glass-surface">
          {projects.map(project => { const Icon = project.icon; return <a className="project-row" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
            <span className="project-icon"><Icon /></span>
            <span className="project-name">{project.name}<small>{project.detail}</small></span>
            <ArrowUpRight className="project-arrow" />
          </a> })}
        </div>
      </section>

      <section className="content-section section-wrap" id="activity">
        <div className="section-heading"><span>02</span><h2>Activity</h2></div>
        <div className="activity-shell glass-surface"><GitHubActivity theme="dark" /></div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading"><span>03</span><h2>About</h2></div>
        <div className="about-list glass-surface">
          <div className="about-line"><Code2 /><div><strong>Engineering</strong><span>Android · Web · Backend</span></div></div>
          <div className="about-line"><BriefcaseBusiness /><div><strong>Cognizant</strong><span>.NET Full Stack · 2026</span></div></div>
          <div className="about-line"><GraduationCap /><div><strong>CBIT, Hyderabad</strong><span>B.E. Information Technology · 2026</span></div></div>
        </div>
      </section>
    </main>

    <nav className="floating-dock glass-surface" aria-label="Page navigation">
      <a href="#home" aria-label="Home"><Home /></a>
      <a href="#work" aria-label="Work"><BriefcaseBusiness /></a>
      <a href="#activity" aria-label="Activity"><Activity /></a>
      <a href="#about" aria-label="About"><UserRound /></a>
    </nav>
    <footer className="footer section-wrap"><span>© 2026 Vinith Reddy</span><span>Built with intention.</span></footer>
  </div>
}

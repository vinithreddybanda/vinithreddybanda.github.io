import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDownRight, ArrowUpRight, AudioLines, BookOpen, Braces, BriefcaseBusiness,
  CalendarDays, Code2, Github, GraduationCap, Layers3, Linkedin, Mail, MapPin,
  Moon, Music2, Sun, Workflow, Database, MonitorSmartphone,
} from 'lucide-react'
import { GitHubActivity } from './components/GitHubActivity'
import type { Theme } from './theme'

const projects = [
  {
    number: '01',
    name: 'Prettify',
    kind: 'ANDROID / MUSIC',
    description: 'An open-source music app built around reliable playback and a considered Compose experience.',
    stack: 'Kotlin · Media3 · Jetpack Compose',
    href: 'https://github.com/vinithreddybanda/prettify',
    icon: Music2,
  },
  {
    number: '02',
    name: 'Journal AI',
    kind: 'WEB / AI',
    description: 'A private journaling product with daily writing and contextual mood insights.',
    stack: 'Next.js · Supabase · AI',
    href: 'https://journalaiapp.vinithreddybanda.me',
    icon: BookOpen,
  },
  {
    number: '03',
    name: 'CareSchedule',
    kind: 'PLATFORM / HEALTHCARE',
    description: 'A clinic scheduling platform with role-based workflows and conflict-aware appointments.',
    stack: '.NET · React · SQL Server',
    href: 'https://github.com/vinithreddybanda',
    icon: CalendarDays,
  },
  {
    number: '04',
    name: 'Hearth',
    kind: 'WEB / COMMUNITY',
    description: 'A map-led community product for local discovery, civic reporting and volunteering.',
    stack: 'Next.js · Maps · Supabase',
    href: 'https://github.com/vinithreddybanda',
    icon: MapPin,
  },
]

const capabilities = [
  { label: 'Mobile', value: 'Kotlin · Compose · Media3' },
  { label: 'Frontend', value: 'React · TypeScript · Next.js' },
  { label: 'Backend', value: 'C# · ASP.NET Core · REST' },
  { label: 'Data', value: 'PostgreSQL · SQL Server · Supabase' },
]

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101112' : '#f5f5f3')
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }, [theme])

  return (
    <div className="portfolio">
      <header className="header">
        <a className="brand" href="#home" aria-label="Vinith Reddy home">
          <span className="brand-mark">v.</span>
          <span className="brand-name">VINITH REDDY</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#activity">Activity</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <SocialLink href="https://github.com/vinithreddybanda" label="GitHub"><Github /></SocialLink>
          <SocialLink href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin /></SocialLink>
          <button className="theme-button" type="button" onClick={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-main">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> INDIA</div>
            <h1>Thoughtful<br />software. <span>Solid</span><br /><span>systems.</span></h1>
            <p className="hero-summary">I’m Vinith — I build digital products across Android and the web, with a focus on clear interfaces and dependable engineering.</p>
            <div className="hero-links">
              <a className="text-link" href="#work">Explore work <ArrowDownRight /></a>
              <a className="text-link muted-link" href="mailto:vinithreddybanda@gmail.com">Get in touch <ArrowUpRight /></a>
            </div>
            <div className="hero-location"><MapPin /> HYDERABAD, INDIA <span /> OPEN TO OPPORTUNITIES</div>
          </div>

          <div className="architecture" aria-label="Product engineering architecture overview">
            <div className="architecture-head"><span>HOW I BUILD</span><span>01 — 03</span></div>
            <div className="architecture-flow">
              <div className="architecture-node">
                <div className="architecture-icon"><MonitorSmartphone /></div>
                <div><span className="architecture-label">01 / EXPERIENCE</span><strong>Interface</strong><small>Compose · React · Motion</small></div>
                <span className="architecture-node-mark">UI</span>
              </div>
              <div className="architecture-connector"><i /></div>
              <div className="architecture-node">
                <div className="architecture-icon"><Workflow /></div>
                <div><span className="architecture-label">02 / LOGIC</span><strong>Application</strong><small>Media3 · .NET · APIs</small></div>
                <span className="architecture-node-mark">CORE</span>
              </div>
              <div className="architecture-connector"><i /></div>
              <div className="architecture-node">
                <div className="architecture-icon"><Database /></div>
                <div><span className="architecture-label">03 / FOUNDATION</span><strong>Data & services</strong><small>PostgreSQL · SQL Server</small></div>
                <span className="architecture-node-mark">DATA</span>
              </div>
            </div>
            <div className="architecture-foot"><span><Braces /> FULL-STACK THINKING</span><span>DESIGN → BUILD → SHIP</span></div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading"><div><span className="section-kicker">01 / SELECTED WORK</span><h2>Things I’ve built<span>.</span></h2></div><span className="section-aside">A selection of products<br />and experiments.</span></div>
          <div className="project-list">
            {projects.map(project => {
              const Icon = project.icon
              return <a className="project-row" href={project.href} target="_blank" rel="noreferrer" key={project.number}>
                <span className="project-number">{project.number}</span>
                <span className="project-symbol"><Icon /></span>
                <span className="project-main"><span className="project-kind">{project.kind}</span><strong>{project.name}</strong><span className="project-description">{project.description}</span></span>
                <span className="project-stack">{project.stack}</span>
                <span className="project-arrow"><ArrowUpRight /></span>
              </a>
            })}
          </div>
          <a className="all-projects" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight /></a>
        </section>

        <section className="section stack-section" id="stack">
          <div className="section-heading"><div><span className="section-kicker">02 / TOOLKIT</span><h2>My working stack<span>.</span></h2></div><span className="section-aside">Tools chosen for the<br />problem, not the trend.</span></div>
          <div className="capability-list">
            {capabilities.map((item, index) => <div className="capability-row" key={item.label}><span className="capability-index">0{index + 1}</span><strong>{item.label}</strong><span>{item.value}</span></div>)}
          </div>
        </section>

        <section className="section experience-section">
          <div className="section-heading"><div><span className="section-kicker">03 / EXPERIENCE</span><h2>Where I’ve been<span>.</span></h2></div></div>
          <div className="experience-list">
            <div className="experience-row"><span className="experience-icon"><BriefcaseBusiness /></span><div><strong>.NET Full Stack Intern</strong><span>Cognizant Technology Solutions</span></div><small>FEB — MAY 2026</small></div>
            <div className="experience-row"><span className="experience-icon"><GraduationCap /></span><div><strong>B.E. Information Technology</strong><span>Chaitanya Bharathi Institute of Technology · Hyderabad</span></div><small>2023 — 2026 · 8.43 CGPA</small></div>
            <div className="experience-row"><span className="experience-icon"><Layers3 /></span><div><strong>Diploma · Computer Engineering</strong><span>Government Polytechnic · Warangal</span></div><small>2020 — 2023 · 9.74 CGPA</small></div>
          </div>
        </section>

        <section className="section activity-section" id="activity">
          <div className="section-heading"><div><span className="section-kicker">04 / OPEN SOURCE</span><h2>Activity<span>.</span></h2></div><a className="section-outlink" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GITHUB PROFILE <ArrowUpRight /></a></div>
          <div className="activity-wrap"><GitHubActivity theme={theme} /></div>
        </section>

        <section className="contact-section" id="about">
          <div className="contact-copy"><span className="section-kicker">05 / CONTACT</span><h2>Have a good<br />problem to solve<span>?</span></h2><p>Let’s build something useful.</p></div>
          <a className="contact-button" href="mailto:vinithreddybanda@gmail.com"><Mail /> SAY HELLO <ArrowUpRight /></a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">v.</span><span className="brand-name">VINITH REDDY</span></a>
        <span className="footer-note">DESIGNED & BUILT WITH CARE</span>
        <div className="footer-socials"><SocialLink href="https://github.com/vinithreddybanda" label="GitHub"><Github /></SocialLink><SocialLink href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin /></SocialLink><SocialLink href="mailto:vinithreddybanda@gmail.com" label="Email"><Mail /></SocialLink></div>
        <span className="footer-year">© 2026</span>
      </footer>

      <nav className="mobile-dock" aria-label="Quick navigation">
        <a href="#work" aria-label="Work"><Code2 /><span>Work</span></a>
        <a href="#stack" aria-label="Stack"><Layers3 /><span>Stack</span></a>
        <a href="#activity" aria-label="Activity"><AudioLines /><span>Activity</span></a>
        <a href="#about" aria-label="Contact"><Mail /><span>Contact</span></a>
      </nav>
    </div>
  )
}

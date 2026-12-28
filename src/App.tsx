import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, AudioLines, Blocks, BookOpen,
  BriefcaseBusiness, Code2, Command, Github, GraduationCap, Layers3, Linkedin,
  Mail, MapPin, Moon, Music2, Orbit, Sparkles, Sun, Workflow, Zap,
} from 'lucide-react'
import { GitHubActivity } from './components/GitHubActivity'
import type { Theme } from './theme'

type Project = {
  id: string
  name: string
  category: string
  summary: string
  details: string
  stack: string[]
  href: string
  icon: ComponentType<{ size?: number; strokeWidth?: number }>
  visual: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: '01', name: 'Prettify', category: 'ANDROID · OPEN SOURCE',
    summary: 'A music experience engineered around playback first.',
    details: 'Building a focused Android music player with dependable Media3 playback, expressive Compose interfaces and carefully tuned interaction.',
    stack: ['Kotlin', 'Jetpack Compose', 'Media3'],
    href: 'https://github.com/vinithreddybanda/prettify', icon: AudioLines, visual: 'prettify', featured: true,
  },
  {
    id: '02', name: 'Journal AI', category: 'WEB · AI PRODUCT',
    summary: 'A quieter space to understand your day.',
    details: 'A private journaling experience combining daily writing with contextual mood analysis and a persistent personal history.',
    stack: ['Next.js', 'Supabase', 'AI'],
    href: 'https://journalaiapp.vinithreddybanda.me', icon: BookOpen, visual: 'journal',
  },
  {
    id: '03', name: 'CareSchedule', category: 'FULL STACK · HEALTHCARE',
    summary: 'Making complex clinic scheduling predictable.',
    details: 'A role-based scheduling platform with provider availability, leave, holidays and conflict-aware appointment workflows.',
    stack: ['ASP.NET Core', 'React', 'SQL Server'],
    href: 'https://github.com/vinithreddybanda', icon: Blocks, visual: 'care',
  },
  {
    id: '04', name: 'Hearth', category: 'WEB · CIVIC TECH',
    summary: 'A map that brings local communities together.',
    details: 'A map-led community concept for discovering local places, reporting civic issues and coordinating volunteering.',
    stack: ['Next.js', 'Maps', 'Supabase'],
    href: 'https://github.com/vinithreddybanda', icon: Orbit, visual: 'hearth',
  },
]

const skills = [
  { group: 'PRODUCT & INTERFACE', items: 'Kotlin · Jetpack Compose · React · TypeScript · Next.js' },
  { group: 'ENGINEERING', items: 'Media3 · C# · ASP.NET Core · REST APIs · Entity Framework Core' },
  { group: 'DATA & DELIVERY', items: 'PostgreSQL · SQL Server · Supabase · Docker · CI/CD' },
]

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return <a className="social-icon" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon
  return (
    <a className={`project-card project-card--${project.visual} ${project.featured ? 'project-card--featured' : ''}`} href={project.href} target="_blank" rel="noreferrer">
      <div className="project-art" aria-hidden="true">
        <div className="art-topline"><span>PROJECT / {project.id}</span><span><ArrowUpRight size={15} /></span></div>
        {project.visual === 'prettify' && <div className="music-art"><div className="music-disc"><div /></div><div className="music-bars">{Array.from({length: 26},(_,i)=><i key={i} style={{'--bar': `${18 + ((i*37)%72)}%`} as React.CSSProperties}/>)}</div><div className="music-caption"><span>NOW PLAYING</span><b>sound, considered.</b></div></div>}
        {project.visual === 'journal' && <div className="journal-art"><div className="journal-sheet"><span>MONDAY, 08:42</span><b>A little more<br/>clarity.</b><i/><i/><i/><div className="journal-mood">● calm&nbsp; / &nbsp;focused</div></div><div className="journal-orbit"/></div>}
        {project.visual === 'care' && <div className="care-art"><div className="care-window"><div className="care-window-head"><i/><i/><i/><span>Schedule / Today</span></div><div className="care-grid">{Array.from({length:12},(_,i)=><i key={i} className={i===2||i===6||i===9?'active':''}/>)}</div><div className="care-slot"><b>09:30</b><span>Consultation · confirmed</span></div></div></div>}
        {project.visual === 'hearth' && <div className="hearth-art"><div className="map-lines"/><span className="map-pin pin-a"/><span className="map-pin pin-b"/><span className="map-pin pin-c"/><div className="map-card"><MapPin size={13}/><span>Find your nearby</span><b>community.</b></div></div>}
      </div>
      <div className="project-card-body">
        <div className="project-card-meta"><span>{project.category}</span><Icon size={17} strokeWidth={1.6}/></div>
        <h3>{project.name}<ArrowUpRight size={17}/></h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-details">{project.details}</p>
        <div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
    </a>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101110' : '#f3f2ee')
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }, [theme])

  return <div className="site-shell" id="top">
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Vinith Reddy home"><span className="wordmark-symbol">v<span>.</span></span><span>VINITH REDDY BANDA<small>ENGINEER · BUILDER</small></span></a>
      <nav className="main-nav" aria-label="Main navigation"><a href="#work">Work <span>04</span></a><a href="#about">About</a><a href="#activity">Activity</a></nav>
      <div className="header-right"><span className="availability"><i/> AVAILABLE FOR OPPORTUNITIES</span><button className="theme-toggle" type="button" onClick={()=>setTheme(v=>v==='dark'?'light':'dark')} aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button><a className="header-contact" href="mailto:vinithreddybanda@gmail.com">LET’S TALK <ArrowUpRight size={14}/></a></div>
    </header>

    <main>
      <section className="hero-section">
        <div className="hero-overline"><span>PORTFOLIO / 2026</span><span>BASED IN INDIA <MapPin size={12}/></span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-intro"><span className="intro-line"/>Independent-minded software engineer</p>
            <h1>Building<br/><em>what’s next.</em></h1>
            <p className="hero-description">I’m Vinith. I turn complex ideas into thoughtful digital products — from native Android experiences to full-stack systems.</p>
            <div className="hero-actions"><a className="primary-link" href="#work">Explore selected work <ArrowDownRight size={16}/></a><a className="secondary-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer"><Github size={16}/> GitHub profile <ArrowUpRight size={13}/></a></div>
          </div>
          <div className="hero-visual" aria-label="Abstract visual representation of product engineering">
            <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-orbit orbit-three"/>
            <div className="visual-core"><span>V</span><i/></div>
            <div className="visual-label label-top"><span>01</span> DESIGN WITH INTENT</div><div className="visual-label label-right"><span>02</span> ENGINEER THE DETAILS</div><div className="visual-label label-bottom"><span>03</span> SHIP WITH PURPOSE</div>
            <div className="visual-coordinate">17°23' N<br/>78°29' E</div><div className="visual-cross cross-a">+</div><div className="visual-cross cross-b">+</div>
          </div>
        </div>
        <div className="hero-bottom"><span>PRODUCT THINKING <b>×</b> ENGINEERING CRAFT</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div>
      </section>

      <section className="work-section section-block" id="work">
        <div className="section-top"><div><span className="section-index">01 — SELECTED WORK</span><h2>Made with<br/><em>intention.</em></h2></div><p>Small selection of products, systems<br/>and experiments I’ve put into the world.</p></div>
        <div className="project-grid">{projects.map(project=><ProjectCard key={project.id} project={project}/>)}</div>
        <a className="all-work-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer"><span>MORE WORK & OPEN-SOURCE CONTRIBUTIONS</span><span>EXPLORE GITHUB <ArrowUpRight size={14}/></span></a>
      </section>

      <section className="about-section section-block" id="about">
        <div className="section-top"><div><span className="section-index">02 — THE APPROACH</span><h2>Curious by nature.<br/><em>Precise by choice.</em></h2></div><p>Good software should feel simple<br/>because the hard thinking happened<br/>before the interface.</p></div>
        <div className="about-content"><div className="about-statement"><Sparkles size={18}/><p>I care about the details users notice — and the engineering decisions they never have to think about.</p><span>DESIGN × SYSTEMS × EXECUTION</span></div><div className="skill-groups">{skills.map((skill,i)=><div className="skill-row" key={skill.group}><span>0{i+1}</span><div><small>{skill.group}</small><p>{skill.items}</p></div><ArrowUpRight size={15}/></div>)}</div></div>
      </section>

      <section className="experience-section section-block">
        <div className="section-top"><div><span className="section-index">03 — EXPERIENCE & EDUCATION</span><h2>The path<br/><em>so far.</em></h2></div><p>Learning, shipping, iterating.<br/>Always moving forward.</p></div>
        <div className="timeline">
          <div className="timeline-item"><span className="timeline-marker"><BriefcaseBusiness size={15}/></span><div><small>FEB 2026 — MAY 2026 · INTERNSHIP</small><h3>.NET Full Stack Intern</h3><p>Cognizant Technology Solutions</p><span>ASP.NET Core · React · Entity Framework Core · SQL Server</span></div><b>01</b></div>
          <div className="timeline-item"><span className="timeline-marker"><GraduationCap size={15}/></span><div><small>2023 — 2026 · BACHELOR’S DEGREE</small><h3>B.E. Information Technology</h3><p>Chaitanya Bharathi Institute of Technology · Hyderabad</p><span>CGPA 8.43 / 10</span></div><b>02</b></div>
          <div className="timeline-item"><span className="timeline-marker"><Code2 size={15}/></span><div><small>2020 — 2023 · DIPLOMA</small><h3>Computer Engineering</h3><p>Government Polytechnic · Warangal</p><span>CGPA 9.74 / 10</span></div><b>03</b></div>
        </div>
      </section>

      <section className="activity-section section-block" id="activity">
        <div className="section-top"><div><span className="section-index">04 — IN THE OPEN</span><h2>Built in<br/><em>public.</em></h2></div><p>Consistency over noise. A live view<br/>of my public GitHub contributions.</p></div>
        <div className="activity-panel"><div className="activity-panel-head"><div><Github size={18}/><span>github.com/vinithreddybanda</span></div><span>CONTRIBUTION HISTORY ↗</span></div><GitHubActivity theme={theme}/></div>
      </section>

      <section className="contact-section">
        <div className="contact-orbit"><div/><div/><div/></div>
        <div className="contact-content"><span className="section-index">05 — NEXT CHAPTER</span><h2>Have something<br/>worth <em>building?</em></h2><p>I'm always interested in meaningful problems and good people to solve them with.</p><a href="mailto:vinithreddybanda@gmail.com">START A CONVERSATION <ArrowUpRight size={16}/></a></div>
        <div className="contact-aside"><span>LET’S MAKE<br/>IT MATTER.</span><Mail size={20}/></div>
      </section>
    </main>

    <footer className="site-footer"><a className="footer-brand" href="#top">v<span>.</span></a><span>DESIGNED & BUILT BY VINITH REDDY BANDA</span><div><SocialLink href="https://github.com/vinithreddybanda" label="GitHub"><Github/></SocialLink><SocialLink href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin/></SocialLink><SocialLink href="mailto:vinithreddybanda@gmail.com" label="Email"><Mail/></SocialLink></div><span>© 2026 · BACK TO TOP <a href="#top"><ArrowUpRight size={13}/></a></span></footer>
    <nav className="mobile-nav" aria-label="Quick navigation"><a href="#work"><Layers3/><span>Work</span></a><a href="#about"><Command/><span>About</span></a><a href="#activity"><Github/><span>Activity</span></a><a href="#top"><ArrowUpRight/><span>Top</span></a></nav>
  </div>
}

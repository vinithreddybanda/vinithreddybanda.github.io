import { useEffect, useState, type ReactNode } from 'react'
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, Code2, Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Moon, Music2, Orbit, PanelsTopLeft, Sparkles, Sun, Terminal, Workflow, Zap } from 'lucide-react'
import { GitHubActivity } from './components/GitHubActivity'

type Theme = 'light' | 'dark'
const projects = [
  { number:'01', name:'Prettify', type:'Android · Kotlin · Jetpack Compose', description:'An open-source music experience focused on fluid playback, expressive motion and a carefully composed interface.', href:'https://github.com/vinithreddybanda/prettify', icon:Music2, tags:['Kotlin','Media3','Compose'] },
  { number:'02', name:'Journal AI', type:'Full-stack · AI', description:'A private journaling experience that turns daily writing into useful mood insights.', href:'https://journalaiapp.vinithreddybanda.me', icon:Orbit, tags:['Next.js','Supabase','AI'] },
  { number:'03', name:'CareSchedule', type:'.NET · React · SQL Server', description:'A healthcare scheduling platform with role-based workflows and conflict-aware appointment management.', href:'https://github.com/vinithreddybanda', icon:Workflow, tags:['ASP.NET Core','EF Core','React'] },
  { number:'04', name:'Hearth', type:'Web · Maps · Community', description:'A map-led community platform for discovering local places, reporting civic issues and organizing volunteering.', href:'https://github.com/vinithreddybanda', icon:Layers3, tags:['Next.js','Maps','Supabase'] },
]
const skills = ['Kotlin','Jetpack Compose','Media3','C#','.NET','React','TypeScript','Next.js','PostgreSQL']

function IconLink({ href, label, children }: { href:string; label:string; children:ReactNode }) {
  return <a className="icon-link glass-control" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}

export default function App() {
  const [theme,setTheme] = useState<Theme>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try { localStorage.setItem('portfolio-theme',theme) } catch {}
  },[theme])
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) { items.forEach(item=>item.classList.add('is-visible')); return }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }),{threshold:.12,rootMargin:'0px 0px -32px 0px'})
    items.forEach(item=>observer.observe(item))
    return ()=>observer.disconnect()
  },[])

  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Vinith Reddy home"><span className="wordmark-symbol">v</span><span>vinith<span className="wordmark-dot">.</span></span></a>
      <nav className="header-nav" aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#activity">Activity</a></nav>
      <div className="header-actions">
        <IconLink href="https://github.com/vinithreddybanda" label="GitHub"><Github /></IconLink>
        <IconLink href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin /></IconLink>
        <button className="icon-link glass-control theme-toggle" onClick={()=>setTheme(v=>v==='light'?'dark':'light')} aria-label={`Switch to ${theme==='light'?'dark':'light'} theme`}>{theme==='light'?<Moon/>:<Sun/>}</button>
      </div>
    </header>
    <main id="top">
      <section className="hero page-width">
        <div className="hero-copy" data-reveal>
          <div className="availability"><span className="availability-dot"/> SOFTWARE ENGINEER <span className="availability-divider">/</span> INDIA</div>
          <h1>Building things<br/>with <em>intention.</em></h1>
          <p className="hero-description">I’m Vinith — an engineer drawn to thoughtful interfaces, dependable systems and the details that make software feel right.</p>
          <div className="hero-actions"><a className="primary-button liquid-button" href="#work">Explore selected work <ArrowUpRight/></a><a className="quiet-link" href="mailto:vinithreddybanda@gmail.com">Let’s talk <ArrowRight/></a></div>
          <div className="hero-meta"><span><MapPin/> Hyderabad, India</span><span><Sparkles/> Open to building</span></div>
        </div>
        <div className="hero-visual" data-reveal aria-label="Illustrative code workspace">
          <div className="visual-topline"><span className="window-lights"><i/><i/><i/></span><span className="visual-file"><Code2/> portfolio.tsx</span><span className="visual-status"><span/> saved</span></div>
          <div className="editor-body"><aside className="editor-rail"><PanelsTopLeft/><SearchIcon/><Braces/><Terminal/><Activity/></aside><div className="editor-code">
            <div className="code-breadcrumb">src <span>/</span> portfolio.tsx</div>
            <div className="code-lines">
              <div><i>01</i><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
              <div><i>02</i>  name: <span className="code-green">'Vinith Reddy'</span>,</div>
              <div><i>03</i>  focus: [</div>
              <div><i>04</i>    <span className="code-green">'Product engineering'</span>,</div>
              <div><i>05</i>    <span className="code-green">'Android & web'</span>,</div>
              <div><i>06</i>    <span className="code-green">'Human details'</span></div>
              <div><i>07</i>  ],</div>
              <div><i>08</i>  building: <span className="code-orange">'what matters'</span></div>
              <div><i>09</i>{'}'}</div>
              <div className="code-cursor-line"><i>10</i><span className="code-purple">export default</span> developer<span className="cursor-block"/></div>
            </div>
          </div></div>
          <div className="visual-footer"><span><Zap/> Thoughtful by design</span><span>UTF-8 · TypeScript</span></div>
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        </div>
        <a className="scroll-cue" href="#work"><ArrowDown/> SCROLL TO EXPLORE</a>
      </section>
      <section className="intro-strip"><div className="page-width intro-inner"><span className="strip-label">CURRENTLY INTERESTED IN</span><div className="interest-list"><span><Code2/> Product engineering</span><span><Workflow/> Interaction design</span><span><Terminal/> Open source</span><span><Orbit/> Creative technology</span></div></div></section>
      <section className="section page-width" id="work">
        <div className="section-topline" data-reveal><span className="section-index">01 / SELECTED WORK</span><span className="section-note">A few things I’ve been building</span></div>
        <div className="section-heading" data-reveal><h2>Made with<br/><em>purpose.</em></h2><p>Small details. Useful ideas.<br/>Software built to last.</p></div>
        <div className="project-grid">{projects.map(project=>{const Icon=project.icon;return <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.number} data-reveal>
          <div className="project-card-top"><span>{project.number}</span><span className="project-icon"><Icon/></span><ArrowUpRight className="project-open"/></div>
          <div className="project-content"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div>
          <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        </a>})}</div>
      </section>
      <section className="section experience-section"><div className="page-width">
        <div className="section-topline" data-reveal><span className="section-index">02 / EXPERIENCE</span><span className="section-note">Learning by building</span></div>
        <div className="experience-row" data-reveal><div className="experience-icon"><BriefcaseBusiness/></div><div className="experience-main"><span className="project-type">FEB 2026 — MAY 2026</span><h3>.NET Full Stack Intern</h3><p>Cognizant Technology Solutions</p></div><span className="experience-detail">ASP.NET Core · React · SQL Server</span></div>
        <div className="experience-row" data-reveal><div className="experience-icon"><GraduationCap/></div><div className="experience-main"><span className="project-type">2023 — 2026</span><h3>B.E. Information Technology</h3><p>Chaitanya Bharathi Institute of Technology · Hyderabad</p></div><span className="experience-detail">CGPA 8.43</span></div>
        <div className="experience-row" data-reveal><div className="experience-icon"><Code2/></div><div className="experience-main"><span className="project-type">2020 — 2023</span><h3>Diploma · Computer Engineering</h3><p>Government Polytechnic · Warangal</p></div><span className="experience-detail">CGPA 9.74</span></div>
      </div></section>
      <section className="section page-width" id="about">
        <div className="section-topline" data-reveal><span className="section-index">03 / ABOUT</span><span className="section-note">A little about how I work</span></div>
        <div className="about-layout"><div className="about-copy" data-reveal><h2>Curious by nature.<br/><em>Engineer by craft.</em></h2><p>I enjoy working across the stack — from shaping an interface to designing the systems behind it. I care about clarity, performance and making every interaction earn its place.</p><a className="quiet-link" href="mailto:vinithreddybanda@gmail.com">Get in touch <ArrowUpRight/></a></div>
          <div className="skills-panel" data-reveal><div className="skills-title"><span>TOOLS & TECHNOLOGIES</span><Braces/></div><div className="skills-list">{skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>
        </div>
      </section>
      <section className="section page-width activity-section" id="activity">
        <div className="section-topline" data-reveal><span className="section-index">04 / OPEN SOURCE</span><span className="section-note">Consistency over noise</span></div>
        <div className="activity-heading" data-reveal><h2>Always<br/><em>in progress.</em></h2><a className="quiet-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight/></a></div>
        <div className="activity-frame" data-reveal><GitHubActivity theme={theme}/></div>
      </section>
      <section className="contact-section"><div className="page-width contact-inner" data-reveal><span className="section-index">05 / NEXT</span><h2>Have something<br/><em>good in mind?</em></h2><a className="primary-button liquid-button" href="mailto:vinithreddybanda@gmail.com">Start a conversation <Mail/></a></div></section>
    </main>
    <footer className="site-footer page-width"><a className="wordmark" href="#top"><span className="wordmark-symbol">v</span><span>vinith<span className="wordmark-dot">.</span></span></a><span>Designed & built by Vinith Reddy</span><div className="footer-links"><a href="https://github.com/vinithreddybanda" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/vinithreddybanda/" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:vinithreddybanda@gmail.com" aria-label="Email"><Mail/></a></div><span className="copyright">© 2026</span></footer>
  </div>
}

function SearchIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4 4"/></svg> }

import { useState, type ReactNode } from 'react'
import { Activity, ArrowUpRight, BriefcaseBusiness, Code2, FolderGit2, Github, GraduationCap, Home, Linkedin, Mail, Music2, UserRound } from 'lucide-react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassTabBar, GlassTabBarPanel } from './components/liquid-glass/glass-tab-bar'
import { GitHubActivity } from './components/GitHubActivity'

type Page = 'home' | 'work' | 'activity' | 'about'
const projects = [
  { name:'Prettify', detail:'Android · Kotlin', href:'https://github.com/vinithreddybanda/prettify', icon:Music2 },
  { name:'Journal AI', detail:'Web · AI', href:'https://github.com/vinithreddybanda', icon:Activity },
  { name:'CareSchedule', detail:'.NET · React', href:'https://github.com/vinithreddybanda', icon:BriefcaseBusiness },
  { name:'Hearth', detail:'Web · Maps', href:'https://github.com/vinithreddybanda', icon:Code2 },
]
const navItems = [
  { value:'home' as const, label:'Home', icon:<Home strokeWidth={1.65}/> },
  { value:'work' as const, label:'Work', icon:<FolderGit2 strokeWidth={1.65}/> },
  { value:'activity' as const, label:'GitHub', icon:<Activity strokeWidth={1.65}/> },
  { value:'about' as const, label:'About', icon:<UserRound strokeWidth={1.65}/> },
]
function Social({href,label,children}:{href:string;label:string;children:ReactNode}) {
  return <a className="social-icon" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}
export default function App() {
  const [page,setPage]=useState<Page>('home')
  return <div className="site-shell">
    <header className="topbar">
      <button className="mark" onClick={()=>setPage('home')} aria-label="Home">v.</button>
      <nav className="socials" aria-label="Social links">
        <Social href="https://github.com/vinithreddybanda" label="GitHub"><Github/></Social>
        <Social href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin/></Social>
        <Social href="mailto:vinithreddybanda@gmail.com" label="Email"><Mail/></Social>
      </nav>
    </header>
    <main className="page-stage">
      <GlassTabBar<Page> aria-label="Sections" value={page} onValueChange={setPage} items={navItems} className="floating-nav" surface="hybrid" lens="frosted">
        <GlassTabBarPanel value="home">
          <section className="page page-home">
            <div className="hero">
              <h1>Vinith Reddy<span>.</span></h1>
              <p>Software engineer.</p>
              <div className="hero-links">
                <GlassButton size="lg" material="tinted" icon={<ArrowUpRight/>} onClick={()=>setPage('work')}>Work</GlassButton>
                <GlassButton size="lg" icon={<Mail/>} onClick={()=>window.location.href='mailto:vinithreddybanda@gmail.com'}>Contact</GlassButton>
              </div>
            </div>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="work">
          <section className="page page-work">
            <div className="project-list">
              {projects.map(project=>{const Icon=project.icon;return <a className="project-row" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
                <span className="project-icon"><Icon/></span>
                <span className="project-name">{project.name}<small>{project.detail}</small></span>
                <ArrowUpRight className="project-arrow"/>
              </a>})}
            </div>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="activity">
          <section className="page page-activity">
            <GlassCard className="activity-card" surface="hybrid">
              <GitHubActivity theme="dark"/>
            </GlassCard>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="about">
          <section className="page page-about">
            <div className="about-line"><Code2/><div><strong>Engineering</strong><span>Android · Web · Backend</span></div></div>
            <div className="about-line"><BriefcaseBusiness/><div><strong>Cognizant</strong><span>.NET Full Stack · 2026</span></div></div>
            <div className="about-line"><GraduationCap/><div><strong>CBIT, Hyderabad</strong><span>B.E. Information Technology · 2026</span></div></div>
          </section>
        </GlassTabBarPanel>
      </GlassTabBar>
    </main>
  </div>
}

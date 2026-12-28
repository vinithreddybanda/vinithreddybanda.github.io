import { useState, type ReactNode } from 'react'
import { Activity, ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, FolderGit2, Github, GraduationCap, Home, Linkedin, Mail, MapPin, Music2, UserRound } from 'lucide-react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassTabBar, GlassTabBarPanel } from './components/liquid-glass/glass-tab-bar'
import { GitHubActivity } from './components/GitHubActivity'

type Page = 'home' | 'work' | 'activity' | 'about'
const projects = [
  { name:'Prettify', type:'Android', description:'An open-source music player built around reliable playback and expressive interaction.', stack:'Kotlin · Compose · Media3', href:'https://github.com/vinithreddybanda/prettify', icon:Music2 },
  { name:'Journal AI', type:'AI · Web', description:'A private journal that turns daily reflections into useful mood insights.', stack:'Next.js · Supabase · Groq', href:'https://github.com/vinithreddybanda', icon:Activity },
  { name:'CareSchedule', type:'Full stack', description:'Clinic scheduling with role-based workflows and conflict-aware appointment slots.', stack:'.NET · React · SQL Server', href:'https://github.com/vinithreddybanda', icon:BriefcaseBusiness },
  { name:'Hearth', type:'Civic tech', description:'A community map for local places, civic reports and volunteering.', stack:'Next.js · Maps · Supabase', href:'https://github.com/vinithreddybanda', icon:MapPin },
]
const navItems = [
  { value:'home' as const, label:'Home', icon:<Home strokeWidth={1.7}/> },
  { value:'work' as const, label:'Work', icon:<FolderGit2 strokeWidth={1.7}/> },
  { value:'activity' as const, label:'Activity', icon:<Activity strokeWidth={1.7}/> },
  { value:'about' as const, label:'About', icon:<UserRound strokeWidth={1.7}/> },
]
function SocialLink({href,label,children}:{href:string;label:string;children:ReactNode}) {
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}
export default function App() {
  const [page,setPage]=useState<Page>('home')
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={e=>{e.preventDefault();setPage('home')}} aria-label="Vinith home"><span className="wordmark-icon">v.</span><span>vinith reddy</span></a>
      <div className="socials">
        <SocialLink href="https://github.com/vinithreddybanda" label="GitHub"><Github/></SocialLink>
        <SocialLink href="https://www.linkedin.com/in/vinithreddybanda/" label="LinkedIn"><Linkedin/></SocialLink>
        <SocialLink href="mailto:vinithreddybanda@gmail.com" label="Email"><Mail/></SocialLink>
      </div>
    </header>
    <main className="page-stage" key={page}>
      <GlassTabBar<Page> aria-label="Portfolio sections" value={page} onValueChange={setPage} items={navItems} className="floating-nav" surface="hybrid" lens="frosted">
        <GlassTabBarPanel value="home">
          <section className="page page-home">
            <div className="hero-copy">
              <div className="availability"><span/>Open to opportunities</div>
              <h1>Building things<br/><span>that feel right.</span></h1>
              <p className="hero-lead">I'm Vinith — a software engineer working across Android, web and backend systems.</p>
              <div className="hero-actions">
                <GlassButton size="lg" material="tinted" className="bg-white text-black" icon={<ArrowUpRight/>} onClick={()=>setPage('work')}>Explore work</GlassButton>
                <GlassButton size="lg" icon={<Mail/>} onClick={()=>window.location.href='mailto:vinithreddybanda@gmail.com'}>Contact</GlassButton>
              </div>
              <div className="location"><MapPin size={14}/>India</div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="orb orb-large"/><div className="orb orb-small"/><div className="glass-orbit orbit-one"/><div className="glass-orbit orbit-two"/>
              <div className="hero-monogram">V<span>R</span></div><div className="visual-caption">01 / 26</div>
            </div>
            <button className="scroll-cue" onClick={()=>setPage('work')} aria-label="View selected work"><ArrowDown/></button>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="work">
          <section className="page page-work">
            <div className="page-heading"><span className="eyebrow">Selected projects</span><h1>Made with<br/><span>intention.</span></h1></div>
            <div className="project-grid">{projects.map((project,index)=>{const Icon=project.icon;return <a className="project-link" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
              <GlassCard className="project-card" surface="hybrid">
                <div className="project-top"><Icon/><span>0{index+1}</span></div>
                <div><span className="project-type">{project.type}</span><h2>{project.name}</h2><p>{project.description}</p></div>
                <div className="project-bottom"><span>{project.stack}</span><ArrowUpRight/></div>
              </GlassCard>
            </a>})}</div>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="activity">
          <section className="page page-activity">
            <div className="page-heading"><span className="eyebrow">GitHub</span><h1>Built in<br/><span>the open.</span></h1></div>
            <GlassCard className="activity-card" surface="hybrid"><GitHubActivity theme="dark"/><a className="text-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight/></a></GlassCard>
          </section>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="about">
          <section className="page page-about">
            <div className="page-heading"><span className="eyebrow">A little about me</span><h1>Curious by<br/><span>default.</span></h1></div>
            <div className="about-grid">
              <GlassCard className="about-card" surface="hybrid"><Code2 className="about-icon"/><h2>Engineering</h2><p>Android, full-stack applications, APIs and the systems that make products dependable.</p></GlassCard>
              <GlassCard className="about-card" surface="hybrid"><BriefcaseBusiness className="about-icon"/><h2>Experience</h2><p><strong>Cognizant</strong><br/>.NET Full Stack Intern · Feb — May 2026</p></GlassCard>
              <GlassCard className="about-card about-wide" surface="hybrid"><GraduationCap className="about-icon"/><div><h2>Education</h2><p><strong>CBIT, Hyderabad</strong> · B.E. Information Technology · 2026</p><p><strong>Government Polytechnic, Warangal</strong> · Diploma, Computer Engineering · 2023</p></div></GlassCard>
            </div>
            <div className="about-footer"><p>Have something interesting in mind?</p><GlassButton icon={<ArrowUpRight/>} onClick={()=>window.location.href='mailto:vinithreddybanda@gmail.com'}>Let's talk</GlassButton></div>
          </section>
        </GlassTabBarPanel>
      </GlassTabBar>
    </main>
    <footer className="site-footer"><span>© {new Date().getFullYear()} Vinith Reddy Banda</span><span>Made with care <span className="footer-dot">·</span> India</span></footer>
  </div>
}

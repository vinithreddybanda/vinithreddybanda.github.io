import {useEffect,useState} from 'react'
import {Github,Linkedin,Mail,Sun,Moon,ArrowUpRight,ArrowUp,FileText,Copy,Check} from 'lucide-react'
import {setTheme as applyTheme,warmTheme,type Theme} from './theme'
import {GlassActionButton} from './components/liquid-glass/glass-action-button'

const sections=[
 {id:'about',label:'About'},
 {id:'work',label:'Selected work'},
 {id:'experience',label:'Experience'},
 {id:'education',label:'Education'},
 {id:'contact',label:'Contact'},
]
const projects=[
 {name:'Prettify',url:'https://github.com/vinithreddybanda/prettify',description:'An open-source Android music experience focused on reliable playback, careful interaction design and a cohesive native interface.'},
 {name:'CareSchedule',url:'https://github.com/vinithreddybanda',description:'A healthcare scheduling platform with role-based workflows, REST APIs and scheduling logic designed to prevent provider double-bookings.'},
 {name:'Journal AI',url:'https://github.com/vinithreddybanda/journalai',description:'An AI-assisted journaling application built with Next.js, Supabase and Groq, with mood analysis and a containerized deployment pipeline.'},
 {name:'Hearth',url:'https://github.com/vinithreddybanda',description:'A sustainability-focused social map for discovering local places, reporting civic issues and organizing community volunteering.'},
 {name:'Thalassemia Blood Warriors',url:'https://github.com/vinithreddybanda',description:'An AI-for-good hackathon project using Azure OpenAI and retrieval-augmented generation to support blood-donor discovery and emergency coordination.'},
]
export default function App(){
 const[theme,setTheme]=useState<Theme>(()=>document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light')
 const[active,setActive]=useState('about')
 const[copyState,setCopyState]=useState(false)
 useEffect(()=>{
  const elements=sections.map(s=>document.getElementById(s.id)).filter((x):x is HTMLElement=>!!x)
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)
   if(visible[0])setActive(visible[0].target.id)
  },{rootMargin:'-88px 0px -60% 0px'})
  elements.forEach(e=>observer.observe(e))
  return()=>observer.disconnect()
 },[])
 const toggle=(e:React.MouseEvent<HTMLButtonElement>)=>turnTheme(theme==='dark'?'light':'dark',e.currentTarget,setTheme)
 const copy=async()=>{try{await navigator.clipboard.writeText(window.location.href);setCopyState(true);window.setTimeout(()=>setCopyState(false),1400)}catch{}}
 return <>
  <header className="docs-header">
   <div className="docs-header-inner">
    <a href="#top" className="docs-wordmark"><span>Vinith</span><strong>Reddy Banda</strong></a>
    <nav className="docs-nav" aria-label="Main navigation">
     <a href="#about" aria-current={active==='about'?'location':undefined}>About</a>
     <a href="#work" aria-current={active==='work'?'location':undefined}>Work</a>
     <a href="#experience" aria-current={active==='experience'?'location':undefined}>Experience</a>
     <a href="#contact" aria-current={active==='contact'?'location':undefined}>Contact</a>
    </nav>
    <div className="docs-header-actions">
     <a className="docs-icon-button" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
     <GlassActionButton
      size="sm"
      material="tinted"
      className="docs-theme-action"
      onPointerEnter={warmTheme}
      onFocus={warmTheme}
      pendingLabel="Switching"
      successLabel="Changed"
      resetAfter={900}
      onAction={() => Promise.resolve()}
      icon={theme==='dark'?<Sun/>:<Moon/>}
      sweep={{from:'center',colors:null,change:()=>applyTheme(theme==='dark'?'light':'dark',setTheme)}}
      aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'}
     >
      Theme
     </GlassActionButton>
    </div>
    <nav className="docs-mobile-nav" aria-label="Mobile navigation">
     {sections.map(s=><a key={s.id} href={'#'+s.id} aria-current={active===s.id?'location':undefined}>{s.label}</a>)}
    </nav>
   </div>
  </header>
  <div id="top" className="docs-frame docs-layout">
   <aside className="docs-sidebar">
    <nav className="docs-side-scroll" aria-label="Portfolio sections">
     <div className="docs-side-group">
      <p className="docs-side-label">Profile</p>
      <a className="docs-side-link" href="#about" aria-current={active==='about'?'location':undefined}>About me</a>
      <a className="docs-side-link" href="#work" aria-current={active==='work'?'location':undefined}>Selected work</a>
     </div>
     <div className="docs-side-group">
      <p className="docs-side-label">Background</p>
      <a className="docs-side-link" href="#experience" aria-current={active==='experience'?'location':undefined}>Experience</a>
      <a className="docs-side-link" href="#education" aria-current={active==='education'?'location':undefined}>Education</a>
     </div>
     <div className="docs-side-group">
      <p className="docs-side-label">Elsewhere</p>
      <a className="docs-side-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub ↗</a>
      <a className="docs-side-link" href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a className="docs-side-link" href="mailto:vinithreddybanda@gmail.com">Email ↗</a>
     </div>
    </nav>
    <div style={{paddingTop:16}}>
     <div style={{border:'1px solid var(--border)',borderRadius:12,padding:14,background:'var(--surface)'}}>
      <p style={{margin:'0 0 7px',fontSize:12,fontWeight:550}}>Currently building</p>
      <p style={{margin:0,color:'var(--muted-foreground)',fontSize:12,lineHeight:1.6}}>Prettify · Android music player</p>
     </div>
    </div>
   </aside>
   <main className="docs-main">
    <article className="docs-article">
     <header className="docs-article-head">
      <p className="docs-crumb">Portfolio / Introduction</p>
      <h1 className="docs-title">Vinith Reddy Banda</h1>
      <p className="docs-description">Software engineer building considered experiences across Android, web and developer tooling.</p>
      <div className="docs-actions">
       <a className="docs-action" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer"><Github size={14}/>GitHub</a>
       <a className="docs-action" href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer"><Linkedin size={14}/>LinkedIn</a>
       <a className="docs-action" href="mailto:vinithreddybanda@gmail.com"><Mail size={14}/>Contact</a>
       <button className="docs-action" onClick={copy}>{copyState?<Check size={14}/>:<Copy size={14}/>} {copyState?'Copied':'Copy link'}</button>
      </div>
     </header>
     <section id="about" className="docs-section">
      <h2>About</h2>
      <p>I am an engineer interested in the space where reliable systems meet thoughtful interfaces. I work across Android, web applications and developer tooling, with a particular focus on performance, interaction quality and maintainable architecture.</p>
      <p>I care about how software behaves under real conditions: playback that does not break, interfaces that remain responsive, and systems whose complexity stays understandable.</p>
     </section>
     <section id="work" className="docs-section">
      <h2>Selected work</h2>
      <p>A selection of projects and experiments. Each one is built to solve a concrete problem, not to inflate a feature list.</p>
      <div className="docs-project-list">
       {projects.map((p,i)=><article className="docs-project" key={p.name}>
        <span className="docs-project-index">{String(i+1).padStart(2,'0')}</span>
        <h3 className="docs-project-title"><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3>
        <p className="docs-project-description">{p.description}</p>
        <a className="docs-project-arrow" href={p.url} target="_blank" rel="noreferrer" aria-label={'Open '+p.name}><ArrowUpRight size={14}/></a>
       </article>)}
      </div>
     </section>
     <section id="experience" className="docs-section">
      <h2>Experience</h2>
      <div className="docs-entry">
       <h3>Cognizant Technology Solutions</h3>
       <p>.NET Full Stack Intern · February 2026 – May 2026</p>
       <p>Worked across ASP.NET Core, React, Entity Framework Core, SQL Server and REST APIs, contributing to full-stack application development.</p>
      </div>
     </section>
     <section id="education" className="docs-section">
      <h2>Education</h2>
      <div className="docs-columns">
       <div className="docs-column">
        <p className="docs-column-label">Bachelor's degree</p>
        <article className="docs-entry"><h3>Chaitanya Bharati Institute of Technology</h3><p>B.E. · Information Technology<br/>2022–2026 · Hyderabad, India<br/>CGPA 8.43</p></article>
       </div>
       <div className="docs-column">
        <p className="docs-column-label">Diploma</p>
        <article className="docs-entry"><h3>Government Polytechnic, Warangal</h3><p>Computer Engineering<br/>2020–2023 · Warangal, India<br/>CGPA 9.74</p></article>
       </div>
      </div>
     </section>
     <section id="contact" className="docs-section">
      <h2>Contact</h2>
      <p>For thoughtful collaborations, engineering opportunities or a conversation about building better software.</p>
      <div className="docs-contact"><a href="mailto:vinithreddybanda@gmail.com">vinithreddybanda@gmail.com ↗</a><span className="docs-crumb">Open to meaningful work</span></div>
     </section>
    </article>
    <aside className="docs-toc">
     <p className="docs-toc-label">On this page</p>
     <nav className="docs-toc-list" aria-label="On this page">
      {sections.map(s=><a key={s.id} href={'#'+s.id} aria-current={active===s.id?'location':undefined}>{s.label}</a>)}
     </nav>
     <a href="#top" className="docs-back-top"><ArrowUp size={13}/>Back to top</a>
    </aside>
   </main>
  </div>
  <footer className="docs-footer">
   <div className="docs-footer-grid">
    <div className="docs-footer-brand"><a className="docs-wordmark" href="#top"><span>Vinith</span><strong>Reddy Banda</strong></a><p>Software engineer building thoughtful products and reliable experiences.</p></div>
    <nav className="docs-footer-group"><strong>Portfolio</strong><a href="#about">About</a><a href="#work">Selected work</a><a href="#experience">Experience</a><a href="#education">Education</a></nav>
    <nav className="docs-footer-group"><strong>Elsewhere</strong><a href="https://github.com/vinithreddybanda">GitHub</a><a href="https://www.linkedin.com/in/vinithreddybanda/">LinkedIn</a><a href="mailto:vinithreddybanda@gmail.com">Email</a></nav>
    <nav className="docs-footer-group"><strong>Current focus</strong><a href="https://github.com/vinithreddybanda/prettify">Prettify · Android</a><a href="https://github.com/vinithreddybanda/journalai">Journal AI</a></nav>
   </div>
   <div className="docs-footer-bottom"><div className="docs-footer-bottom-inner"><span>© {new Date().getFullYear()} Vinith Reddy Banda</span><span className="docs-footer-stack">React · WebGL2 · UI SDK</span><a href="#top">Back to top ↑</a></div></div>
  </footer>
 </>
}

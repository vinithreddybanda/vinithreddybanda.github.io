import './blood.css'
import {useEffect,useState} from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Github, Linkedin,
  Mail, MapPin, Terminal, ExternalLink, Braces, Layers3, Cpu
} from 'lucide-react'
import {GitHubActivity} from './components/GitHubActivity'

const nav = [
  {id:'work',label:'Work'},
  {id:'activity',label:'Activity'},
  {id:'experience',label:'Experience'},
  {id:'about',label:'About'},
  {id:'contact',label:'Contact'},
]

const projects = [
  {
    number:'01',name:'Prettify',kind:'ANDROID · OPEN SOURCE',year:'2026',
    description:'An open-source music experience built around dependable playback, deliberate interaction design and a cohesive native Android interface.',
    stack:['Kotlin','Jetpack Compose','Media3'],
    href:'https://github.com/vinithreddybanda/prettify',
    featured:true,
  },
  {
    number:'02',name:'Journal AI',kind:'AI · FULL STACK',year:'2025',
    description:'A private journaling experience that turns daily reflections into useful mood insights, powered by a modern web stack and language models.',
    stack:['Next.js','Supabase','Groq'],
    href:'https://github.com/vinithreddybanda/journalai',
    featured:false,
  },
  {
    number:'03',name:'CareSchedule',kind:'HEALTHCARE · PLATFORM',year:'2026',
    description:'A clinic scheduling platform with role-based workflows, provider availability and appointment rules designed to prevent booking conflicts.',
    stack:['ASP.NET Core','React','SQL Server'],
    href:'https://github.com/vinithreddybanda',
    featured:false,
  },
  {
    number:'04',name:'Hearth',kind:'CIVIC TECH · MAPS',year:'2025',
    description:'A community-first map for discovering local places, reporting civic issues and making neighbourhood volunteering easier to coordinate.',
    stack:['Next.js','Google Maps','Supabase'],
    href:'https://github.com/vinithreddybanda',
    featured:false,
  },
  {
    number:'05',name:'Thalassemia Blood Warriors',kind:'AI FOR GOOD · HACKATHON',year:'2025',
    description:'An Azure-based RAG prototype exploring donor discovery, emergency coordination and access to structured blood-donation information.',
    stack:['Azure OpenAI','RAG','Python'],
    href:'https://github.com/vinithreddybanda',
    featured:false,
  },
]

const skills = ['Android engineering','Full-stack development','Interface engineering','API design','AI integrations','Deployment & tooling']

function SectionHeading({number,title,detail}:{number:string,title:string,detail:string}) {
  return <div className="blood-rail">
    <span className="blood-index">{number} <i> / </i> 05</span>
    <h2>{title}</h2>
    <p>{detail}</p>
  </div>
}

export default function App(){
  const [active,setActive]=useState('work')
  const [menuOpen,setMenuOpen]=useState(false)
  const [copied,setCopied]=useState(false)

  useEffect(()=>{
    document.documentElement.dataset.theme='dark'
    document.documentElement.style.colorScheme='dark'
    const nodes=nav.map(item=>document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0]
      if(visible)setActive(visible.target.id)
    },{rootMargin:'-18% 0px -62% 0px',threshold:[0,.15,.35,.6]})
    nodes.forEach(node=>observer.observe(node))
    return()=>observer.disconnect()
  },[])

  const goTo=(id:string)=>{
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})
  }
  const copyEmail=async()=>{
    try{
      await navigator.clipboard.writeText('vinithreddybanda@gmail.com')
      setCopied(true)
      window.setTimeout(()=>setCopied(false),1600)
    }catch{}
  }

  return <div className="blood-site" id="top">
    <div className="blood-topline">
      <span><i className="blood-live-dot"/> PERSONAL PORTFOLIO <b>·</b> SOFTWARE ENGINEERING</span>
      <span className="blood-topline-right">INDIA <b>—</b> {new Date().getFullYear()}</span>
    </div>

    <header className="blood-header">
      <a className="blood-brand" href="#top" aria-label="Vinith Reddy Banda home">
        <span className="blood-brand-mark">V<span>R</span>B</span>
        <span className="blood-brand-name">VINITH REDDY BANDA</span>
      </a>
      <nav className="blood-nav" aria-label="Main navigation">
        {nav.map(item=><a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined} onClick={e=>{e.preventDefault();goTo(item.id)}}>{item.label}</a>)}
      </nav>
      <a className="blood-header-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13}/></a>
      <button className="blood-menu-toggle" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>
        <span/><span/>
      </button>
    </header>
    {menuOpen&&<nav className="blood-mobile-nav" aria-label="Mobile navigation">
      {nav.map(item=><a key={item.id} href={'#'+item.id} onClick={e=>{e.preventDefault();goTo(item.id)}}>{item.label}<ArrowUpRight size={15}/></a>)}
      <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={15}/></a>
    </nav>}

    <main>
      <section className="blood-hero" aria-labelledby="hero-title">
        <div className="blood-hero-copy">
          <p className="blood-kicker"><span>01</span> ENGINEERING WITH INTENT</p>
          <h1 id="hero-title">BUILDING<br/><em>SOFTWARE</em><br/>THAT <span>MATTERS.</span></h1>
          <p className="blood-hero-lead">I'm Vinith — a software engineer focused on the details where reliable systems meet thoughtful interfaces.</p>
          <div className="blood-hero-actions">
            <a className="blood-button blood-button-primary" href="#work" onClick={e=>{e.preventDefault();goTo('work')}}>EXPLORE MY WORK <ArrowDown size={14}/></a>
            <a className="blood-button blood-button-quiet" href="mailto:vinithreddybanda@gmail.com">GET IN TOUCH <ArrowUpRight size={14}/></a>
          </div>
          <div className="blood-hero-meta">
            <span><MapPin size={13}/> INDIA</span>
            <span><i/> ANDROID · WEB · SYSTEMS</span>
          </div>
        </div>

        <div className="blood-hero-art" aria-label="Code illustration">
          <div className="blood-art-top"><span><i/> LIVE BUILD NOTES</span><span>VRB / 001</span></div>
          <div className="blood-code-window">
            <div className="blood-code-title"><span>approach.ts</span><span>TS&nbsp; / &nbsp;UTF-8</span></div>
            <pre aria-label="Engineering principles"><code>
<span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-white">engineer</span> = {'{'} 
<span className="code-muted">02</span>   <span className="code-red">reliability</span>: <span className="code-green">'non-negotiable'</span>,
<span className="code-muted">03</span>   <span className="code-red">interfaces</span>: <span className="code-green">'intentional'</span>,
<span className="code-muted">04</span>   <span className="code-red">performance</span>: <span className="code-green">'measurable'</span>,
<span className="code-muted">05</span>   <span className="code-red">complexity</span>: <span className="code-green">'under control'</span>,
<span className="code-muted">06</span>   <span className="code-red">curiosity</span>: <span className="code-purple">Infinity</span>,
<span className="code-muted">07</span> {'}'}
<span className="code-muted">08</span>
<span className="code-muted">09</span> <span className="code-purple">export default</span> <span className="code-white">engineer</span><span className="code-red">;</span><span className="blood-caret"/></code></pre>
            <div className="blood-code-foot"><span><span className="blood-code-dot"/> SYSTEMS READY</span><span>BUILD / 2026</span></div>
          </div>
          <div className="blood-art-caption"><span>FIG. 01</span><span>THE PRINCIPLES BEHIND THE PROCESS</span></div>
          <div className="blood-art-stamp">MAKE<br/>IT<br/><span>WORK.</span></div>
        </div>
        <div className="blood-hero-bottom"><span>SCROLL TO EXPLORE</span><span className="blood-scroll-line"/></div>
      </section>

      <div className="blood-signal-strip">
        <span>FOCUS AREAS</span>
        {['NATIVE ANDROID','FULL-STACK SYSTEMS','INTERACTION DESIGN','OPEN SOURCE'].map(label=><b key={label}>{label}<i>✳</i></b>)}
      </div>

      <section className="blood-band" id="work">
        <SectionHeading number="01" title="Selected work" detail="A few things I've designed, built and shipped."/>
        <div className="blood-band-body">
          <div className="blood-work-intro"><p>REAL PROBLEMS. CONSIDERED SOLUTIONS.</p><span>PROJECT INDEX <b>05</b></span></div>
          <div className="blood-project-grid">
            {projects.map(project=><article className={'blood-project'+(project.featured?' blood-project-featured':'')} key={project.number}>
              <div className="blood-project-top"><span>{project.number} <i>/</i> {project.kind}</span><span>{project.year}</span></div>
              <div className="blood-project-main">
                <div className="blood-project-symbol">{project.number==='01'?<Layers3/>:project.number==='02'?<Braces/>:project.number==='03'?<Cpu/>:<Code2/>}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <div className="blood-project-bottom">
                <div className="blood-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={'Open '+project.name}><ArrowUpRight size={18}/></a>
              </div>
            </article>)}
          </div>
          <a className="blood-all-work" href="https://github.com/vinithreddybanda?tab=repositories" target="_blank" rel="noreferrer">BROWSE ALL REPOSITORIES <ArrowUpRight size={14}/></a>
        </div>
      </section>

      <section className="blood-band blood-band-activity" id="activity">
        <SectionHeading number="02" title="Activity log" detail="Consistency is built one contribution at a time."/>
        <div className="blood-band-body">
          <div className="blood-activity-heading"><div><span>GITHUB / CONTRIBUTIONS</span><h3>A record of<br/><em>showing up.</em></h3></div><a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">VIEW PROFILE <ArrowUpRight size={13}/></a></div>
          <div className="blood-activity-shell"><GitHubActivity theme="dark"/></div>
        </div>
      </section>

      <section className="blood-band" id="experience">
        <SectionHeading number="03" title="Experience" detail="Where engineering meets delivery."/>
        <div className="blood-band-body">
          <article className="blood-experience">
            <div className="blood-experience-date">FEB 2026 — MAY 2026 <span>·</span> INTERNSHIP</div>
            <div className="blood-experience-main">
              <div><h3>Cognizant Technology Solutions</h3><p className="blood-role">.NET FULL STACK INTERN</p></div>
              <p>Contributed to full-stack application development across ASP.NET Core, React, Entity Framework Core and SQL Server, working with REST APIs and data-driven workflows.</p>
              <div className="blood-tags"><span>C#</span><span>ASP.NET CORE</span><span>REACT</span><span>EF CORE</span><span>SQL SERVER</span></div>
            </div>
            <span className="blood-experience-arrow"><ArrowUpRight size={18}/></span>
          </article>
        </div>
      </section>

      <section className="blood-band" id="about">
        <SectionHeading number="04" title="About me" detail="The person behind the pull requests."/>
        <div className="blood-band-body blood-about-layout">
          <div className="blood-about-statement">GOOD SOFTWARE IS<br/>A BALANCE OF<br/><em>ENGINEERING</em><br/>AND EMPATHY.</div>
          <div className="blood-about-copy">
            <p className="blood-about-lead">I care about what happens after the demo.</p>
            <p>How an app behaves when the network drops. Whether playback stays gapless. Whether an interface feels immediate, clear and predictable. Whether the architecture remains understandable six months later.</p>
            <p>My work moves between Android, web applications and backend systems. I enjoy turning complex requirements into products that feel simple to use and are dependable under the hood.</p>
            <div className="blood-capabilities">{skills.map((skill,i)=><span key={skill}><i>0{i+1}</i>{skill}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="blood-band" id="education">
        <SectionHeading number="05" title="Education" detail="The foundation so far."/>
        <div className="blood-band-body blood-education-list">
          <article><span className="blood-education-year">2023 — 2026</span><div><h3>Chaitanya Bharati Institute of Technology</h3><p>B.E. · Information Technology</p><span>HYDERABAD, INDIA</span></div><b>8.43 <small>CGPA</small></b></article>
          <article><span className="blood-education-year">2020 — 2023</span><div><h3>Government Polytechnic, Warangal</h3><p>Diploma · Computer Engineering</p><span>WARANGAL, INDIA</span></div><b>9.74 <small>CGPA</small></b></article>
        </div>
      </section>

      <section className="blood-contact" id="contact">
        <div className="blood-contact-top"><span>HAVE A GOOD PROBLEM?</span><span>LET'S BUILD SOMETHING USEFUL.</span></div>
        <h2>LET'S MAKE<br/><em>IT HAPPEN.</em></h2>
        <div className="blood-contact-bottom">
          <p>For engineering opportunities, collaborations or a thoughtful conversation about software.</p>
          <div className="blood-contact-actions">
            <a className="blood-button blood-button-primary" href="mailto:vinithreddybanda@gmail.com">SAY HELLO <ArrowUpRight size={15}/></a>
            <button className="blood-button blood-button-quiet" onClick={copyEmail}>{copied?<Check size={14}/>:<Mail size={14}/>} {copied?'COPIED':'COPY EMAIL'}</button>
          </div>
        </div>
      </section>
    </main>

    <footer className="blood-footer">
      <a className="blood-brand" href="#top"><span className="blood-brand-mark">V<span>R</span>B</span><span className="blood-brand-name">VINITH REDDY BANDA</span></a>
      <span>DESIGNED WITH INTENT. BUILT WITH CARE.</span>
      <div><a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={12}/></a><a href="https://www.linkedin.com/in/vinithreddybanda/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={12}/></a><a href="mailto:vinithreddybanda@gmail.com">EMAIL <ArrowUpRight size={12}/></a></div>
      <small>© {new Date().getFullYear()} VINITH REDDY BANDA</small>
    </footer>
  </div>
}

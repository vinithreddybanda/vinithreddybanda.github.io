import {useEffect,useMemo,useRef,useState,type CSSProperties} from 'react'
import type {Theme} from '../theme'

type Props={theme:Theme}
type Contribution={date:string;count:number;level:0|1|2|3|4}
type ApiResponse={total:Record<string,number>;contributions:Contribution[]}
type Day=Contribution|null

const API='https://github-contributions-api.jogruber.de/v4/vinithreddybanda?y=all'

function dateLabel(value:string){
 return new Date(value+'T12:00:00').toLocaleDateString('en-IN',{weekday:'long',month:'long',day:'numeric',year:'numeric'})
}

export function GitHubActivity({theme}:Props){
 const[response,setResponse]=useState<ApiResponse|null>(null)
 const[year,setYear]=useState(new Date().getFullYear())
 const[selected,setSelected]=useState<Contribution|null>(null)
 const[loading,setLoading]=useState(true)
 const[error,setError]=useState(false)
 const holdTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const didLongPress=useRef(false)
 const [yearMenuOpen,setYearMenuOpen]=useState(false)
 const yearMenuRef=useRef<HTMLDivElement>(null)
 const yearTriggerRef=useRef<HTMLButtonElement>(null)
 const yearOptionRefs=useRef<Array<HTMLButtonElement|null>>([])

 useEffect(()=>{
  const controller=new AbortController()
  fetch(API,{signal:controller.signal})
   .then(result=>{if(!result.ok)throw new Error('Contribution request failed');return result.json() as Promise<ApiResponse>})
   .then(data=>{setResponse(data);const available=Object.keys(data.total).filter(key=>/^\d{4}$/.test(key)).map(Number).sort((a,b)=>b-a);if(available.length)setYear(current=>available.includes(current)?current:available[0]);setLoading(false)})
   .catch((reason:unknown)=>{if(!(reason instanceof Error)||reason.name!=='AbortError'){setError(true);setLoading(false)}})
  return()=>controller.abort()
 },[])

 const years=useMemo(()=>response?Object.keys(response.total).filter(key=>/^\d{4}$/.test(key)).map(Number).sort((a,b)=>b-a):[],[response])
 const calendar=useMemo(()=>{
  if(!response)return {weeks:[] as Day[][],total:0}
  const days=response.contributions.filter(day=>day.date.startsWith(String(year))).sort((a,b)=>a.date.localeCompare(b.date))
  if(!days.length)return {weeks:[] as Day[][],total:response.total[String(year)]??0}
  const first=new Date(year,0,1).getDay()
  const weeks:Day[][]=[]
  let week:Day[]=[]
  for(let i=0;i<first;i++)week.push(null)
  for(const day of days){week.push(day);if(week.length===7){weeks.push(week);week=[]}}
  if(week.length){while(week.length<7)week.push(null);weeks.push(week)}
  return {weeks,total:response.total[String(year)]??days.reduce((sum,day)=>sum+day.count,0)}
 },[response,year])

 const clearHold=()=>{if(holdTimer.current){clearTimeout(holdTimer.current);holdTimer.current=null}}
 const startHold=(day:Contribution)=>{clearHold();didLongPress.current=false;holdTimer.current=setTimeout(()=>{didLongPress.current=true;setSelected(day)},420)}
 const stopHold=()=>clearHold()
 useEffect(()=>{
  if(!yearMenuOpen)return
  yearOptionRefs.current[0]?.focus()
  const closeOutside=(event:PointerEvent)=>{
   if(!yearMenuRef.current?.contains(event.target as Node))setYearMenuOpen(false)
  }
  const closeEscape=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){setYearMenuOpen(false);yearTriggerRef.current?.focus()}
  }
  document.addEventListener('pointerdown',closeOutside)
  document.addEventListener('keydown',closeEscape)
  return()=>{document.removeEventListener('pointerdown',closeOutside);document.removeEventListener('keydown',closeEscape)}
 },[yearMenuOpen])
 const chooseYear=(value:number)=>{
  setYear(value)
  setSelected(null)
  setYearMenuOpen(false)
  yearTriggerRef.current?.focus()
 }
 const moveYearFocus=(event:React.KeyboardEvent<HTMLButtonElement>,index:number)=>{
  let next=index
  if(event.key==='ArrowDown')next=(index+1)%years.length
  else if(event.key==='ArrowUp')next=(index-1+years.length)%years.length
  else if(event.key==='Home')next=0
  else if(event.key==='End')next=years.length-1
  else return
  event.preventDefault()
  yearOptionRefs.current[next]?.focus()
 }

 return <div className="github-activity" data-theme={theme}>
  <div className="github-activity-topline">
   <div className="github-activity-total" aria-live="polite">
    <strong>{loading?'—':calendar.total.toLocaleString('en-IN')}</strong>
    <span>contributions in {year}</span>
   </div>
   <div className="github-year-select" ref={yearMenuRef}>
    <button
     ref={yearTriggerRef}
     className="github-year-trigger"
     type="button"
     aria-haspopup="listbox"
     aria-expanded={yearMenuOpen}
     aria-controls="github-year-options"
     disabled={loading||years.length===0}
     onClick={()=>setYearMenuOpen(open=>!open)}
     onKeyDown={event=>{if(event.key==='ArrowDown'||event.key==='Enter'||event.key===' '){event.preventDefault();setYearMenuOpen(true)}}}
    >
     <span>{year}</span>
     <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
    </button>
    <div id="github-year-options" className="github-year-menu" role="listbox" aria-label="Contribution year" data-open={yearMenuOpen}>
     {years.map((value,index)=><button
      key={value}
      ref={node=>{yearOptionRefs.current[index]=node}}
      type="button"
      role="option"
      aria-selected={year===value}
      tabIndex={year===value?0:-1}
      className="github-year-option"
      onClick={()=>chooseYear(value)}
      onKeyDown={event=>moveYearFocus(event,index)}
     >
      <span>{value}</span>
      {year===value&&<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>}
     </button>)}
    </div>
   </div>
  </div>
  {loading?<div className="github-activity-loading" aria-label="Loading GitHub activity"><span/><span/><span/><span/><span/><span/><span/></div>
   :error?<p className="github-activity-state">Contribution history is temporarily unavailable. <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">View GitHub profile ↗</a></p>
   :calendar.weeks.length===0?<p className="github-activity-state">No public contribution history is available for this year.</p>
   :<div className="github-activity-scroll">
    <div className="github-activity-grid" style={{'--week-count':calendar.weeks.length} as CSSProperties}>
     {calendar.weeks.map((week,index)=><div className="github-activity-week" key={index}>
      {week.map((day,dayIndex)=>day?<button
       key={day.date}
       type="button"
       className="github-activity-cell"
       data-level={day.level}
       aria-label={dateLabel(day.date)+': '+day.count+' contributions. Press and hold for details.'}
       title={dateLabel(day.date)+': '+day.count+' contributions'}
       onPointerDown={()=>startHold(day)}
       onPointerUp={stopHold}
       onPointerCancel={stopHold}
       onPointerLeave={stopHold}
       onContextMenu={event=>{event.preventDefault();setSelected(day)}}
       onClick={()=>{if(didLongPress.current){didLongPress.current=false;return}setSelected(current=>current?.date===day.date?null:day)}}
      />:<span className="github-activity-cell github-activity-cell-empty" key={'empty-'+index+'-'+dayIndex}/>)}
     </div>)}
    </div>
   </div>}
  {selected&&<div className="github-activity-tip" role="status" aria-live="polite">
   <span className="github-activity-tip-mark" data-level={selected.level}/>
   <span><strong>{selected.count.toLocaleString('en-IN')} {selected.count===1?'contribution':'contributions'}</strong><small>{dateLabel(selected.date)}</small></span>
   <button type="button" onClick={()=>setSelected(null)} aria-label="Dismiss day details">×</button>
  </div>}
  <div className="github-activity-footer">
   <span>Less</span>
   <span className="github-activity-legend" aria-hidden="true">{[0,1,2,3,4].map(level=><i key={level} data-level={level}/>)}</span>
   <span>More</span>
   <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub profile ↗</a>
  </div>
 </div>
}

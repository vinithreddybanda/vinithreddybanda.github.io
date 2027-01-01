import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Theme } from '../theme'
type Props = { theme: Theme }
type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type ApiResponse = { total: Record<string, number>; contributions: Contribution[] }
type Day = Contribution | null
const API = 'https://github-contributions-api.jogruber.de/v4/vinithreddybanda?y=all'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
function dateLabel(value: string) {
  return new Date(value + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}
const mondayOffset = (date: Date) => (date.getDay() + 6) % 7

export function GitHubActivity({ theme }: Props) {
  const [response, setResponse] = useState<ApiResponse | null>(null)
  const [year, setYear] = useState(new Date().getFullYear())
  const [selected, setSelected] = useState<Contribution | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [yearOpen, setYearOpen] = useState(false)
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const didLongPress = useRef(false)
  const yearWrap = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    const controller = new AbortController()
    fetch(API, { signal: controller.signal }).then(result => {
      if (!result.ok) throw new Error('Contribution request failed')
      return result.json() as Promise<ApiResponse>
    }).then(data => {
      setResponse(data)
      const available = Object.keys(data.total || {}).filter(value => /^\d{4}$/.test(value)).map(Number).sort((a,b)=>b-a)
      if (available.length) setYear(current => available.includes(current) ? current : available[0])
      setLoading(false)
    }).catch((reason: unknown) => {
      if (!(reason instanceof Error) || reason.name !== 'AbortError') { setError(true); setLoading(false) }
    })
    return () => controller.abort()
  }, [])

  const years = useMemo(() => response
    ? Object.keys(response.total || {}).filter(value => /^\d{4}$/.test(value)).map(Number).sort((a,b)=>b-a)
    : [], [response])

  const calendar = useMemo(() => {
    if (!response) return { weeks: [] as Day[][], total: 0, monthWeeks: [] as number[] }
    const days = (response.contributions || []).filter(day => day.date.startsWith(String(year))).sort((a,b)=>a.date.localeCompare(b.date))
    if (!days.length) return { weeks: [] as Day[][], total: response.total?.[String(year)] ?? 0, monthWeeks: [] as number[] }
    const offset = mondayOffset(new Date(year,0,1))
    const all: Day[] = Array(offset).fill(null).concat(days)
    while (all.length % 7) all.push(null)
    const weeks: Day[][] = []
    for (let index=0; index<all.length; index+=7) weeks.push(all.slice(index,index+7))
    const monthWeeks = MONTHS.map((_,month) => {
      const dayOfYear = Math.floor((new Date(year,month,1).getTime()-new Date(year,0,1).getTime())/86400000)
      return Math.floor((offset+dayOfYear)/7)+1
    })
    return { weeks, total: response.total?.[String(year)] ?? days.reduce((sum,day)=>sum+day.count,0), monthWeeks }
  }, [response,year])

  useEffect(() => {
    if (!yearOpen) return
    optionRefs.current[0]?.focus()
    const outside = (event: PointerEvent) => { if (!yearWrap.current?.contains(event.target as Node)) setYearOpen(false) }
    const escape = (event: KeyboardEvent) => { if (event.key==='Escape') setYearOpen(false) }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',escape)
    return () => { document.removeEventListener('pointerdown',outside); document.removeEventListener('keydown',escape) }
  },[yearOpen])

  const clearHold = () => {
    if (holdTimer.current) { window.clearTimeout(holdTimer.current); holdTimer.current=null }
  }
  const startHold = (day: Contribution) => {
    clearHold()
    didLongPress.current=false
    holdTimer.current=window.setTimeout(()=>{didLongPress.current=true;setSelected(day)},430)
  }
  const chooseYear = (value:number) => {setYear(value);setSelected(null);setYearOpen(false)}
  const moveYearFocus = (event:React.KeyboardEvent<HTMLButtonElement>,index:number) => {
    let next=index
    if(event.key==='ArrowDown') next=(index+1)%years.length
    else if(event.key==='ArrowUp') next=(index-1+years.length)%years.length
    else if(event.key==='Home') next=0
    else if(event.key==='End') next=years.length-1
    else return
    event.preventDefault()
    optionRefs.current[next]?.focus()
  }

  return <div className="github-activity" data-theme={theme}>
    <div className="activity-topline">
      <div className="activity-total" aria-live="polite">
        <strong>{loading?'—':calendar.total.toLocaleString('en-IN')}</strong>
        <span>contributions in {year}</span>
      </div>
      <div className="activity-year" ref={yearWrap}>
        <button type="button" className="activity-year-trigger" aria-haspopup="listbox" aria-expanded={yearOpen}
          disabled={loading||years.length===0} onClick={()=>setYearOpen(value=>!value)}
          onKeyDown={event=>{if(['ArrowDown','Enter',' '].includes(event.key)){event.preventDefault();setYearOpen(true)}}}>
          {year}<span className="year-chevron"/>
        </button>
        <div className="activity-year-menu" data-open={yearOpen?'true':'false'} role="listbox" aria-label="Contribution year">
          {years.map((value,index)=><button key={value} ref={node=>{optionRefs.current[index]=node}}
            className="activity-year-option" type="button" role="option" aria-selected={year===value}
            onClick={()=>chooseYear(value)} onKeyDown={event=>moveYearFocus(event,index)}>
            <span>{value}</span>{year===value&&<span className="year-check">✓</span>}
          </button>)}
        </div>
      </div>
    </div>
    {loading ? <div className="activity-skeleton" aria-label="Loading GitHub activity">{Array.from({length:53*7},(_,i)=><span key={i}/>)}</div>
    : error ? <p className="activity-message">Contribution history is temporarily unavailable. <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">View GitHub ↗</a></p>
    : calendar.weeks.length===0 ? <p className="activity-message">No public contributions are available for {year}.</p>
    : <div className="activity-calendar">
      <div className="weekday-labels" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
      <div className="activity-calendar-main">
        <div className="month-labels" style={{'--week-count':calendar.weeks.length} as CSSProperties} aria-hidden="true">
          {MONTHS.map((month,index)=><span key={month} style={{gridColumn:calendar.monthWeeks[index]}}>{month}</span>)}
        </div>
        <div className="activity-grid" style={{'--week-count':calendar.weeks.length} as CSSProperties}>
          {calendar.weeks.map((week,index)=><div className="activity-week" key={index}>
            {week.map((day,dayIndex)=>day
              ? <button key={day.date} type="button" className="activity-cell" data-level={day.level}
                  aria-label={dateLabel(day.date)+': '+day.count+' contributions. Press and hold for details.'}
                  title={dateLabel(day.date)+': '+day.count+' contributions'}
                  onPointerDown={()=>startHold(day)} onPointerUp={clearHold} onPointerCancel={clearHold} onPointerLeave={clearHold}
                  onContextMenu={event=>{event.preventDefault();setSelected(day)}}
                  onClick={()=>{if(didLongPress.current){didLongPress.current=false;return}setSelected(current=>current?.date===day.date?null:day)}}/>
              : <span className="activity-cell activity-cell-empty" key={'empty-'+index+'-'+dayIndex}/>)}
          </div>)}
        </div>
      </div>
    </div>}
    {selected&&<div className="activity-tip" role="status" aria-live="polite">
      <span className="activity-tip-mark" data-level={selected.level}/>
      <span><strong>{selected.count.toLocaleString('en-IN')} {selected.count===1?'contribution':'contributions'}</strong><small>{dateLabel(selected.date)}</small></span>
      <button type="button" onClick={()=>setSelected(null)} aria-label="Dismiss day details">×</button>
    </div>}
    <div className="activity-legend">
      <span>Less</span><span className="legend-cells" aria-hidden="true">{[0,1,2,3,4].map(level=><i key={level} data-level={level}/>)}</span>
      <span>More</span><a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">GitHub profile ↗</a>
    </div>
  </div>
}
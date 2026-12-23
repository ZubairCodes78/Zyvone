'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Arrow } from '../ui/Arrow'

// Founder-supplied summaries, not verbatim quotes or platform ratings.
const clients = [
  {name:'Cantt Dental Care', kind:'Dental practice', focus:'On-time', emphasis:'delivery.', summary:'The clinic appreciated the quality of the work and the on-time delivery.', project:'cantt-dental-care'},
  {name:'Virago', kind:'Instagram creator', focus:'Quality', emphasis:'of work.', summary:'Virago highlighted the quality of the work and the support she received.'},
  {name:'Al Raheem Engineering', kind:'Industrial machinery', focus:'Reliable', emphasis:'support.', summary:'The team valued the support and the fact that the work was delivered on time.', project:'al-raheem-engineering'},
  {name:'Adam & John', kind:'Two clients · United States', focus:'Great work,', emphasis:'on time.', summary:'Both clients praised the work, the support and the timely delivery.'},
]

export function ClientStories() {
  const [index,setIndex] = useState(0)
  const [paused,setPaused] = useState(false)
  const [hover,setHover] = useState(false)
  const [visible,setVisible] = useState(false)
  const region = useRef<HTMLElement>(null)
  const start = useRef<number | null>(null)

  useEffect(()=>{
    const el = region.current
    if (!el) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const respectMotion = () => { if (motion.matches) setPaused(true) }
    respectMotion()
    motion.addEventListener('change',respectMotion)
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.2})
    observer.observe(el)
    return ()=>{ observer.disconnect(); motion.removeEventListener('change',respectMotion) }
  },[])
  useEffect(()=>{
    if (paused || hover || !visible) return
    const timer = window.setInterval(()=>{
      if (!document.hidden) setIndex(i=>(i+1)%clients.length)
    },6500)
    return ()=>window.clearInterval(timer)
  },[paused,hover,visible])

  function move(delta:number) {
    setPaused(true)
    setIndex(i=>(i+delta+clients.length)%clients.length)
  }

  return <section className="client-stories" ref={region} aria-label="Client feedback" aria-roledescription="carousel"
    onMouseEnter={()=>setHover(matchMedia('(hover: hover)').matches)} onMouseLeave={()=>setHover(false)}
    onFocus={event=>{if(event.target.matches(':focus-visible')) setPaused(true)}}>
    <div className="wrap">
      <div className="client-bar">
        <div><h2>Client <em>feedback.</em></h2><p>Summarised by Muhammad Zubair</p></div>
        <div className="slide-controls">
          <button aria-label="Previous feedback" onClick={()=>move(-1)}>←</button>
          <button aria-label={paused?'Play feedback':'Pause feedback'} onClick={()=>{setHover(false); setPaused(!paused)}}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={paused?'M4 2L16 9 4 16Z':'M4 3h3v12H4zM11 3h3v12h-3z'}/>
            </svg>
          </button>
          <button aria-label="Next feedback" onClick={()=>move(1)}>→</button>
        </div>
      </div>
      <div className="slide-window" aria-live={paused?'polite':'off'}
        onTouchStart={event=>{start.current=event.touches[0].clientX}}
        onTouchEnd={event=>{
          const dx=event.changedTouches[0].clientX-(start.current??event.changedTouches[0].clientX)
          if(Math.abs(dx)>45) move(dx<0?1:-1)
          start.current=null
        }}>
        <div className="slide-track" style={{translate:-index*100+'%'}}>
          {clients.map((client,i)=><article key={client.name} inert={index!==i} aria-label={`${i+1} of ${clients.length}`}>
            <div className="client-name">
              <span className="studio-label">0{i+1} / 04 &nbsp; · &nbsp; {client.kind}</span>
              <h3>{client.name}</h3>
              {client.project && <Link href={'/work/'+client.project}>View project <Arrow /></Link>}
            </div>
            <div className="client-detail">
              <h4>{client.focus} <em>{client.emphasis}</em></h4>
              <p>{client.summary}</p>
            </div>
          </article>)}
        </div>
      </div>
      <div className="slide-line" aria-hidden="true"><span style={{translate:index*100+'%'}}/></div>
    </div>
  </section>
}

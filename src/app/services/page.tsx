import { Print } from '@/components/Print'
import Link from 'next/link'
import { services } from '@/lib/services'
import { offers } from '@/lib/studio'
import { Arrow } from '@/components/ui/Arrow'
import { FinalCTA } from '@/components/home/FinalCTA'

export const metadata = {
  title: 'Services',
  description: 'Compare web, mobile, SaaS, AI automation, API and commerce services from ZYVONE in Lahore.',
  alternates: { canonical: '/services' },
}
const groups = { BUILD:'Web & mobile', INTELLIGENCE:'AI & automation', ENGINEERING:'Business systems', PRODUCT:'Commerce & design' }

export default function Services() {
  return <>
    <div className="wrap inner directory">
      <header className="print-head">
        <div>
          <div className="studio-label">Services</div>
          <h1>What do you <em>need?</em></h1>
          <p>Choose a starting point. Each service includes a sample scope and a project you can explore.</p>
        </div>
        <Print edition={3} />
      </header>
      <nav className="filters" aria-label="Service categories">
        {Object.entries(groups).map(([id,label])=><a key={id} href={'#'+id}>{label} ↓</a>)}
      </nav>
      {Object.entries(groups).map(([id,label],i)=>(
        <section className="list-block" key={id} id={id}>
          <h2><small>0{i+1}</small>{label}</h2>
          <div>{services.filter(s=>s.pillar===id).map(s=>(
            <Link key={s.slug} href={'/services/'+s.slug}>
              <div><h3>{s.title}</h3><p>{offers[s.slug][0]}</p></div><Arrow />
            </Link>
          ))}</div>
        </section>
      ))}
    </div>
    <FinalCTA />
  </>
}

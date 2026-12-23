import { Print } from '@/components/Print'
import { projects } from '@/lib/projects'
import { Portfolio } from '@/components/Portfolio'
import Link from 'next/link'
import { FinalCTA } from '@/components/home/FinalCTA'

export const metadata = { title: 'Mobile & web apps', alternates: { canonical: '/applications' } }

export default function Collection() {
  return <>
    <div className="wrap inner">
      <header className="print-head">
        <div>
          <Link className="back" href="/work">← All work</Link>
          <h1>Mobile & web <em>apps</em></h1>
        </div>
        <Print edition={4} />
      </header>
      <Portfolio items={projects.filter(item=>item.portfolioCategory==='applications')} />
    </div>
    <FinalCTA />
  </>
}

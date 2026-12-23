import { Print } from '@/components/Print'
import { SocialIcon } from '@/components/ui/SocialIcon'
import Link from 'next/link'
import { founderSocials, coFounderSocials } from '@/lib/socials'
import { Process } from '@/components/home/Process'
import { FinalCTA } from '@/components/home/FinalCTA'
import { Arrow } from '@/components/ui/Arrow'

export const metadata = {
  title: 'About the studio',
  description: 'Meet Muhammad Zubair and Hashir Ahmad, the founders of ZYVONE in Lahore, Pakistan.',
  alternates: { canonical: '/about' },
}

const people = [
  { name:'Muhammad Zubair', role:'Founder · Software & AI', bio:'Zubair builds web apps, SaaS platforms and AI workflows. He turns the first brief into a prototype and leads development through launch.', links:{Instagram:founderSocials.instagram, YouTube:founderSocials.youtube, LinkedIn:founderSocials.linkedin, GitHub:founderSocials.github, X:founderSocials.x} },
  { name:'Hashir Ahmad', role:'Co-founder · Marketing & web', bio:'Hashir works on positioning, marketing and web development. He maps how people find a product and what helps them decide to try it.', links:{Instagram:coFounderSocials.instagram, LinkedIn:coFounderSocials.linkedin, X:coFounderSocials.x} },
]

export default function About() {
  return <>
    <div className="wrap inner">
      <header className="print-head">
        <div>
          <div className="studio-label">Lahore, Pakistan</div>
          <h1>Meet the <em>founders.</em></h1>
          <p>We’re a two-founder digital product studio. You work directly with the people who plan, design and build your software.</p>
        </div>
        <Print edition={2} />
      </header>
      <div className="people">
        {people.map(person=><section key={person.name}>
          <div className="studio-label">{person.role}</div>
          <h2>{person.name}</h2><p>{person.bio}</p>
          <div className="filters">{Object.entries(person.links).map(([label,url])=>
            <a key={label} href={url} target="_blank" rel="noopener noreferrer"><SocialIcon name={label} />{label}</a>)}</div>
        </section>)}
      </div>
      <Link className="ink-link" href="/story">Read our story <Arrow /></Link>
    </div>
    <Process /><FinalCTA />
  </>
}

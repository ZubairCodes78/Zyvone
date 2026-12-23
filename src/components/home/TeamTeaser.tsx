import Image from 'next/image'
import Link from 'next/link'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { Arrow } from '../ui/Arrow'
import { founderSocials } from '@/lib/socials'
export function TeamTeaser() {
  return (
    <section className="wrap founder-story" id="founder">
      <figure>
        <Image src="/zubair-studio.webp" alt="Muhammad Zubair, founder of ZYVONE" fill unoptimized />
      </figure>
      <div>
        <div className="studio-label">Founder · Lahore, Pakistan</div>
        <h2>Muhammad <em>Zubair.</em></h2>
        <p>I started on Fiverr fixing websites. Today I lead SaaS and AI development at ZYVONE, from the first prototype to the software your team uses every day.</p>
        <p>My co-founder Hashir works on how people find your product and decide to try it. We’ll both be part of the conversation.</p>
        <div className="founder-facts"><strong>100+ <span>projects delivered</span></strong><Link href="/story">Our story <Arrow /></Link></div>
        <nav aria-label="Follow Muhammad Zubair">
          {Object.entries({LinkedIn:founderSocials.linkedin,Instagram:founderSocials.instagram,YouTube:founderSocials.youtube}).map(([name,url])=>
            <a key={name} href={url} target="_blank" rel="noopener noreferrer"><SocialIcon name={name}/>{name}</a>)}
        </nav>
      </div>
    </section>
  )
}

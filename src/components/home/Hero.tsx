import Link from 'next/link'
import Image from 'next/image'
import { Arrow } from '../ui/Arrow'
import { StoreDemo } from './StoreDemo'

export function Hero() {
  return (
    <section className="launch studio-home">
      <div className="wrap">
        <div>
          <a className="founder-chip" href="#founder">
            <span><Image src="/founder-banner.webp" alt="" fill unoptimized loading="eager" /></span>
            <div><strong>Muhammad Zubair</strong><small>Founder, ZYVONE</small></div>
            <Arrow />
          </a>
          <h1>We build SaaS<br />&amp; <em>AI systems.</em></h1>
          <p>Work directly with our founders to launch your product, build an online store or automate the work behind each sale.</p>
          <div className="actions">
            <a href="#selected" className="lime-link">Explore work <Arrow /></a>
            <Link className="line-link" href="/services">Our services <Arrow /></Link>
          </div>
        </div>
        <StoreDemo />
      </div>
    </section>
  )
}

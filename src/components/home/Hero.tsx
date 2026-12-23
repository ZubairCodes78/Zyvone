import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '../ui/Arrow'

export function Hero() {
  return (
    <section className="launch">
      <Image className="launch-art" alt="" src="/images/zyvone-glass.webp" width={1942} height={809} unoptimized preload />
      <div className="wrap">
        <div className="studio-label">Digital product studio</div>
        <h1>From idea to<br /><em>live product.</em></h1>
        <p>We design and build SaaS platforms, online stores and AI automations for founders.</p>
        <div className="actions">
          <a href="#selected" className="lime-link">Explore work <Arrow /></a>
          <Link className="line-link" href="/services">Our services <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

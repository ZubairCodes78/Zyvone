import Link from 'next/link'
import { Arrow } from '../ui/Arrow'
import { StoreDemo } from './StoreDemo'

export function Hero() {
  return (
    <section className="launch">
      <div className="wrap">
        <div>
          <div className="studio-label">Digital product studio · Lahore</div>
          <h1>We build apps<br />&amp; <em>automations.</em></h1>
          <p>Launch a SaaS product, open an online store or automate the work that follows each sale.</p>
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

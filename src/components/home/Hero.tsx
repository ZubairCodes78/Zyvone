import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="studio-hero">
      <div>
        <p className="eyebrow-label studio-label">Independent digital product studio</p>
        <h1>We build SaaS<br />&amp; <em>AI systems.</em></h1>
        <p className="studio-intro">We help founders launch software, sell online and automate the work behind each order.</p>
        <div className="studio-actions">
          <Link className="btn-primary" href="/contact">Start a project <span aria-hidden>→</span></Link>
          <a href="#selected">Explore work <span aria-hidden>↓</span></a>
        </div>
      </div>
      <div className="studio-art" aria-hidden>
        <Image src="/images/loop.webp" alt="" width={960} height={960} unoptimized preload />
      </div>
    </section>
  )
}

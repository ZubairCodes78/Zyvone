import { SocialIcon } from '@/components/ui/SocialIcon'
import Link from 'next/link'
import { Arrow } from '../ui/Arrow'
import { founderSocials } from '@/lib/socials'

export function TeamTeaser() {
  return (
    <section className="wrap makers">
      <div className="studio-label">Behind ZYVONE</div>
      <h2>Work directly with <em>the founders.</em></h2>
      <p>Muhammad Zubair leads software and AI development. Hashir Ahmad brings marketing strategy and web development to each project.</p>
      <div className="actions">
        <Link href="/about" className="line-link">Meet the team <Arrow /></Link>
        <a href={founderSocials.instagram} className="line-link"><SocialIcon name="Instagram" />Instagram</a>
        <a href={founderSocials.youtube} className="line-link"><SocialIcon name="YouTube" />YouTube</a>
      </div>
    </section>
  )
}

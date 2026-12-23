import Link from 'next/link'
import { Arrow } from '../ui/Arrow'

export function FinalCTA() {
  return (
    <section className="outro">
      <div className="wrap split-heading">
        <h2>Have a <em>project?</em></h2>
        <Link className="ink-link" href="/contact">Start a project <Arrow /></Link>
      </div>
    </section>
  )
}

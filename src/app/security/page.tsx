import { Arrow } from '@/components/ui/Arrow'
import Link from 'next/link'
import { Print } from '@/components/Print'

export const metadata = {
  title:'Report a security concern',
  description:'Contact ZYVONE about a security concern on our website or a project we built for you.',
  alternates:{canonical:'/security'},
}

export default function Security() {
  return <div className="wrap inner">
    <header className="print-head">
      <div>
        <div className="studio-label">Security</div>
        <h1>Report a <em>concern.</em></h1>
        <p>If you noticed something unexpected on our site or in a project we built for you, contact us privately.</p>
        <a className="ink-link" href="mailto:hello@zyvone.site?subject=Security%20concern">hello@zyvone.site <Arrow /></a>
      </div>
      <Print edition={4} />
    </header>
    <section className="answers">
      <h2>What to <em>share.</em></h2>
      <div>
        <h3>Where and when</h3><p>Include the page address or project name and the approximate time you noticed the issue.</p>
        <h3>What you noticed</h3><p>Describe what appeared on screen and what you expected to see. Please leave out passwords, access codes, customer records and other private information.</p>
        <h3>Privacy questions</h3><p>For questions about the information you share with us, see the section on data security in our privacy policy.</p>
        <Link className="btn-ghost" href="/privacy#data-security">Read our privacy policy →</Link>
      </div>
    </section>
  </div>
}

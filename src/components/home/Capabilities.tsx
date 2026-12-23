import Link from 'next/link'
import { Arrow } from '../ui/Arrow'

const services = [
  ['SaaS development', 'Launch your first paid product with onboarding, billing and customer dashboards.', 'saas-development', 'toolmatic', 'Toolmatic'],
  ['AI automation', 'Sort incoming requests, identify sales opportunities and pass exceptions to a human.', 'ai-automation', 'ai-lead-qualifier', 'Lead qualifier'],
  ['Internal tools', 'Bring quotes, approvals and operations together in one workspace.', 'custom-software-development', 'al-raheem-engineering', 'Al Raheem'],
  ['E-commerce', 'Connect your storefront with inventory, checkout and local delivery.', 'ecommerce-development', 'wearomnia', 'WearOmnia'],
  ['Mobile apps', 'Give your customers an app that works wherever they are, including offline.', 'mobile-app-development', 'paletrix', 'Paletrix'],
]

export function Capabilities() {
  return (
    <section id="services" className="offers">
      <div className="wrap">
        <div className="split-heading">
          <h2>What we <em>build.</em></h2>
          <Link href="/services" className="line-link">All services <Arrow /></Link>
        </div>
        {services.map(([title, detail, slug, project, name], i) => (
          <details key={slug} open={i === 0} name="offers">
            <summary><span>0{i+1}</span><h3>{title}</h3><span aria-hidden /></summary>
            <div>
              <p>{detail}</p>
              <Link href={'/services/' + slug} className="line-link">Service details <Arrow /></Link>
              <Link href={'/work/' + project} className="line-link">{name} case study <Arrow /></Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

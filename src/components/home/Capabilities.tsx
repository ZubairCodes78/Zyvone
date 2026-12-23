import Link from 'next/link'

const services = [
  ['SaaS & web apps', 'Launch your first paid version with onboarding, billing and a customer dashboard.', 'saas-development'],
  ['AI automation', 'Route incoming messages, draft replies and flag exceptions for your team.', 'ai-automation'],
  ['Internal tools', 'Bring quotes, inventory and approvals into one shared workspace.', 'custom-software-development'],
  ['E-commerce', 'Connect your storefront to checkout, order tracking and delivery.', 'ecommerce-development'],
]

export function Capabilities() {
  return (
    <section id="services" className="studio-section">
      <div className="studio-heading">
        <h2>Our <em>services.</em></h2>
        <Link href="/services">All services →</Link>
      </div>
      {services.map(([title, detail, slug], i) => (
        <Link className="studio-row" key={slug} href={`/services/${slug}`}>
          <span className="font-mono">0{i+1}</span>
          <h3>{title}</h3>
          <p>{detail}</p>
          <span aria-hidden>→</span>
        </Link>
      ))}
    </section>
  )
}

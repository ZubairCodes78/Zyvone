import Link from 'next/link'
import { ProjectPreview } from '@/components/ProjectPreview'
import { offers } from '@/lib/studio'
import { projects } from '@/lib/projects'
import type { ServiceItem } from '@/lib/services'
import { Arrow } from '../ui/Arrow'

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const [intro, scope, question, answer] = offers[service.slug]
  const feature = ({'ai-automation':'ai-lead-qualifier','ai-agent-development':'ai-research-decision-agent','business-automation':'whatsapp-automation'} as Record<string,string>)[service.slug] || service.relatedProjectSlugs[0]
  const project = projects.find(item => item.slug === feature)
  const schema = { '@context':'https://schema.org', '@type':'Service', name:service.title, description:intro, provider:{ '@id':'https://www.zyvone.site/#organization' } }
  return (
    <article className="wrap inner service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
      <Link href="/services" className="back">← All services</Link>
      <div className="detail-split">
        <div>
          <h1>{service.title}</h1>
          <p>{intro}</p>
          <div className="btn-row">
            <Link className="btn-primary" href={'/contact?service='+service.slug}>Discuss this service <Arrow /></Link>
            <Link className="btn-ghost" href="/work">See work</Link>
          </div>
        </div>
        {project && <Link className="editorial-link" href={'/work/'+project.slug}>
          <div className="study-art"><ProjectPreview priority src={project.heroImage} alt={project.name} sizes="(max-width:760px) 90vw, 600px"/></div>
          <strong>{project.name} case study <Arrow /></strong>
        </Link>}
      </div>
      <section className="answers">
        <h2>Project <em>scope.</em></h2>
        <div>
          <h3>What can we include?</h3><p>{scope}. We agree on the exact scope before development.</p>
          <h3>{question}</h3><p>{answer}</p>
          <h3>What should I send?</h3><p>Describe who will use it, the task they need to complete and any deadline. A screenshot of the current process helps.</p>
          <Link href={'/contact?service='+service.slug} className="ink-link">Prepare a brief <Arrow /></Link>
        </div>
      </section>
    </article>
  )
}

import Link from 'next/link'
import Image from 'next/image'
import { projects } from '@/lib/projects'

const featured = ['wearomnia', 'toolmatic', 'al-raheem-engineering', 'cantt-dental-care']

export function WorkShowcase() {
  return (
    <section id="selected" className="studio-section">
      <div className="studio-heading">
        <h2>Selected <em>work.</em></h2>
        <Link href="/work">All projects →</Link>
      </div>
      <div className="work-pairs">
        {featured.map(slug => {
          const project = projects.find(item => item.slug === slug)
          if (!project) return null
          return (
            <Link key={slug} href={`/work/${slug}`} scroll={false} className="work-piece">
              <div className="work-frame">
                <Image src={project.heroImage} alt={project.title} fill sizes="(max-width: 760px) 90vw, (max-width: 1400px) 43vw, 600px" />
              </div>
              <h3>{project.name || project.shortTitle}<span aria-hidden>→</span></h3>
              <p>{project.shortTagline}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

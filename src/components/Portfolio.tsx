import Link from 'next/link'
import { ProjectPreview } from '@/components/ProjectPreview'
import type { Project } from '@/lib/projects'
import { stories } from '@/lib/studio'
import { Arrow } from './ui/Arrow'

export function Portfolio({ items }: { items: Project[] }) {
  return (
    <div className="project-index">
      {items.map((item, index) => {
        const [label, , solution] = stories[item.slug]
        return (
          <article key={item.slug}>
            <Link className="project-spread" href={'/work/' + item.slug} aria-label={'View ' + item.name + ' case study'}>
              <div className="study-art">
                <ProjectPreview alt={item.name + ' preview'} src={item.heroImage}
                  sizes="(max-width: 800px) 94vw, (max-width: 1600px) 48vw, 780px"
                  priority={index === 0} />
              </div>
              <div className="project-copy">
                <div className="studio-label"><b>{String(index+1).padStart(2,'0')}</b> {label}</div>
                <h2>{item.name}</h2>
                <p>{solution}</p>
                <span className="ink-link">View case study <Arrow /></span>
              </div>
            </Link>
          </article>
        )
      })}
    </div>
  )
}

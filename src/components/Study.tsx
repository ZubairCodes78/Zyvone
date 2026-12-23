import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/lib/projects'
import { stories } from '@/lib/studio'
import { Arrow } from './ui/Arrow'

export function Study({ project, modal = false }: { project: Project, modal?: boolean }) {
  const [label, challenge, solution] = stories[project.slug]
  const Title = modal ? 'h2' : 'h1'
  return (
    <div className="study">
      <div className="studio-label">{label}</div>
      <Title>{project.name}</Title>
      <div className="study-art">
        <Image src={project.heroImage} alt={project.name + ' preview'} fill sizes="(max-width: 760px) 90vw, 990px" unoptimized={project.heroImage.endsWith('.svg')} />
      </div>
      <div className="study-text">
        <div><h3>The challenge</h3><p>{challenge}</p></div>
        <div><h3>What we built</h3><p>{solution}</p></div>
      </div>
      <div className="studio-tags">{project.stack.slice(0,6).map(item => <span key={item}>{item}</span>)}</div>
      <div className="btn-row">
        {project.link && <a className="btn-ghost" href={project.link} target="_blank" rel="noopener noreferrer">Visit project <Arrow /></a>}
        <Link href="/contact" className="btn-primary">Start a project <Arrow /></Link>
      </div>
    </div>
  )
}

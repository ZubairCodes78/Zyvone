import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { stories } from '@/lib/studio'
import { Arrow } from './ui/Arrow'

export function Portfolio({ items }: { items: Project[] }) {
  return <div className="portfolio">{items.map(item => (
    <Link className="editorial-link" href={'/work/'+item.slug} key={item.slug} scroll={false}>
      <div className="study-art"><Image alt={item.name+' preview'} src={item.heroImage} fill sizes="(max-width:760px) 90vw, (max-width:1440px) 44vw, 675px" unoptimized={item.heroImage.endsWith('.svg')}/></div>
      <strong>{item.name}<Arrow /></strong>
      <span>{stories[item.slug][0]}</span>
    </Link>
  ))}</div>
}

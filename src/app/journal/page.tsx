import Link from 'next/link'
import { articles } from '@/lib/articles'
import { Arrow } from '@/components/ui/Arrow'
import { FinalCTA } from '@/components/home/FinalCTA'

export const metadata = { title:'Journal', alternates:{canonical:'/journal'} }
export default function Journal() {
  const ordered = [...articles].sort((a,b)=>b.dateISO.localeCompare(a.dateISO))
  return <>
    <div className="wrap inner">
      <div className="studio-label">Journal</div>
      <h1>Studio <em>notes.</em></h1>
      <p>Practical guides to planning a first release, choosing software and finding work worth automating.</p>
      <div className="notes">
        {ordered.map(article=><Link key={article.slug} href={'/journal/'+article.slug}>
          <span className="studio-label">{article.category} · {article.readTime} min</span>
          <h2>{article.title}</h2><Arrow />
        </Link>)}
      </div>
    </div>
    <FinalCTA />
  </>
}

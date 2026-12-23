import { Arrow } from '@/components/ui/Arrow'
import Link from 'next/link'
import { articles } from '@/lib/articles'
import { Print } from '@/components/Print'
import { FinalCTA } from '@/components/home/FinalCTA'

export const metadata = { title:'Journal', alternates:{canonical:'/journal'} }
export default function Journal() {
  const ordered = [...articles].sort((a,b)=>b.dateISO.localeCompare(a.dateISO))
  return <>
    <div className="wrap inner journal">
      <div className="studio-label">Journal</div>
      <h1>Studio <em>notes.</em></h1>
      <p>Practical guides to planning a first release, choosing software and finding work worth automating.</p>
      <div className="issues">
        {ordered.map((article,i)=><Link key={article.slug} href={'/journal/'+article.slug}>
          <Print edition={articles.indexOf(article)} />
          <div>
            <span className="studio-label">{article.category} · {article.readTime} min</span>
            <h2>{article.title}</h2>
            {i===0 && <p>{article.excerpt}</p>}
            <span className="read-note">Read article <Arrow /></span>
          </div>
        </Link>)}
      </div>
    </div>
    <FinalCTA />
  </>
}

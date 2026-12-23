import { Print } from '@/components/Print'
import Link from 'next/link'
import { FinalCTA } from '@/components/home/FinalCTA'
import { Arrow } from '@/components/ui/Arrow'

export const metadata = { title:'Our story', alternates:{canonical:'/story'} }
const chapters = [
  ['2021','Small fixes on Fiverr','Zubair and Hashir started with frontend fixes, debugging and prototypes. Each brief taught us to ask what the client wanted the customer to do.'],
  ['2022','After the handover','A site could look finished while the team still copied orders between chats and spreadsheets. We started following the work beyond the screen.'],
  ['2023','Connecting the pieces','We began linking customer-facing pages to the tools people used behind the scenes, from approval steps to order notifications.'],
  ['2025','Building for the next release','Reusable components and shared API patterns gave us a starting point for new products. We could spend more time on the parts specific to each business.'],
  ['2026','The studio today','We build products like WearOmnia, where a shopper can place an order without a message thread, and Toolmatic, where visitors can use a tool without signing up.'],
]
export default function Story() {
  return <>
    <div className="wrap inner history">
      <header className="print-head">
        <div>
          <div className="studio-label">Our story</div>
          <h1>From freelance fixes<br />to <em>full products.</em></h1>
        </div>
        <Print edition={1} />
      </header>
      {chapters.map(([year,title,text])=><section className="chapter" key={year}>
        <h2><time>{year}</time></h2><div><h3>{title}</h3><p>{text}</p></div>
      </section>)}
      <Link href="/work" className="ink-link">Explore our work <Arrow /></Link>
    </div>
    <FinalCTA />
  </>
}

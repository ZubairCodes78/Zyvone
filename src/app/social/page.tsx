import { Arrow } from '@/components/ui/Arrow'
import { Print } from '@/components/Print'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { agencySocials as studio, founderSocials as founder, coFounderSocials as partner } from '@/lib/socials'
import { FinalCTA } from '@/components/home/FinalCTA'

export const metadata = { title:'Social links', alternates:{canonical:'/social'} }
const groups = [
  {name:'ZYVONE', links:{ WhatsApp:"https://wa.me/923167697273", Instagram:studio.instagram, LinkedIn:studio.linkedin, Facebook:studio.facebook, X:studio.x }},
  {name:'Muhammad Zubair', links:{ Instagram:founder.instagram, YouTube:founder.youtube, LinkedIn:founder.linkedin, GitHub:founder.github, X:founder.x }},
  {name:'Hashir Ahmad', links:{ Instagram:partner.instagram, LinkedIn:partner.linkedin, X:partner.x }},
]

export default function Social() {
  return <>
    <div className="wrap inner channels">
      <header className="print-head">
        <div>
          <div className="studio-label">Social links</div>
          <h1>Follow the <em>studio.</em></h1>
          <p>See what we’re building and follow the founders behind each project.</p>
        </div>
        <Print edition={0} />
      </header>
      {groups.map((group,i)=><section key={group.name} className="list-block">
        <div><span className="studio-label">{['Studio','Founder','Co-founder'][i]}</span><h2>{group.name}</h2></div>
        <div className="channel-list">
          {Object.entries(group.links).map(([name,url])=>
            <a href={url} key={name} target="_blank" rel="noopener noreferrer"><SocialIcon name={name} />{name}<span aria-hidden="true"><Arrow /></span></a>)}
        </div>
      </section>)}
    </div>
    <FinalCTA />
  </>
}

import { Arrow } from '@/components/ui/Arrow'
import Link from 'next/link'
import s from './LegalDocument.module.css'

type Props = { kind: 'privacy' | 'terms'; sections: {title:string; text:string}[] }
const anchor = (title:string) => title.toLowerCase().replaceAll(' ', '-')
const number = (i:number) => String(i+1).padStart(2,'0')

function Cover({privacy}: {privacy:boolean}) {
  return <div aria-hidden="true" className={s.art}>
    <div className={s.paper}>
      <span>ZYVONE</span>
      <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {privacy ? <>
          <rect x="19" y="39" width="58" height="45" rx="10" />
          <path d="M30 39V28a18 18 0 0 1 36 0v11M48 61v7"/>
          <circle cx="48" cy="58" r="4" fill="currentColor"/>
        </> : <>
          <path d="M15 76h65M29 60l5-17L68 9l12 12-34 34zM60 17l12 12M34 43l12 12"/>
        </>}
      </svg>
      <i>№ {privacy?'01':'02'}</i>
    </div>
  </div>
}

export function LegalDocument({kind, sections}:Props) {
  const privacy = kind==='privacy'
  const email = 'hello@zyvone.site'
  return <article className={'wrap '+s.page} id="document">
    <header className={s.head}>
      <div>
        <nav aria-label="Legal documents" className={s.tabs}>
          <Link href="/privacy" aria-current={privacy?'page':undefined}>Privacy</Link>
          <Link href="/terms" aria-current={privacy?undefined:'page'}>Terms</Link>
        </nav>
        <h1>{privacy?'Privacy':'Terms of'} <em>{privacy?'Policy':'Service'}</em></h1>
        <p>Last updated <time dateTime="2026-01">January 2026</time></p>
      </div>
      <Cover privacy={privacy} />
    </header>
    <div className={s.body}>
      <nav aria-label="On this page" className={s.guide}>
        <h2 className="studio-label">On this page</h2>
        {sections.map(({title},i)=><a key={title} href={'#'+anchor(title)}><span>{number(i)}</span>{title}</a>)}
      </nav>
      <div className={s.copy}>
        {sections.map(({title,text},i)=>
          <section key={title} id={anchor(title)} tabIndex={-1}>
            <h2><span aria-hidden="true">{number(i)}</span>{title}</h2>
            <p>{text.endsWith(email)?<>{text.slice(0,-email.length)}<a href={'mailto:'+email}>{email}</a></>:text}</p>
          </section>)}
        <div className={s.end}>
          <Link className="line-link" href="/security">Security <Arrow /></Link>
          <a href="#document">Back to top ↑</a>
          <Link className="ink-link" href={privacy?'/terms':'/privacy'}>{privacy?'Terms of Service':'Privacy Policy'} →</Link>
        </div>
      </div>
    </div>
  </article>
}

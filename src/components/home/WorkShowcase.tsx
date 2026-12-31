'use client'

import Link from 'next/link'
import { ProjectPreview } from '@/components/ProjectPreview'
import { useRef, useState } from 'react'
import { Arrow } from '../ui/Arrow'

const cases = [
  {
    slug: 'wearomnia', name: 'WearOmnia', type: 'Fashion commerce',
    title: 'From Instagram orders to a storefront.',
    detail: 'Orders used to arrive in DMs. Shoppers can now check sizing, choose a collection and place a cash-on-delivery order without creating an account.',
  },
  {
    slug: 'caption-studio', name: 'Caption Studio', type: 'AI creator tools',
    title: 'From speech to animated captions.',
    detail: 'Creators can generate English or Hinglish subtitles, edit timing, choose a style and export a Reel or Short directly in the browser, with no added watermark.',
  },
  {
    slug: 'toolmatic', name: 'ToolMatic', type: 'Web platform',
    title: 'Useful tools without a sign-up wall.',
    detail: 'People looking for a quick answer shouldn’t have to create an account first. Toolmatic puts its search and writing tools one click away.',
  },
  {
    slug: 'paletrix', name: 'Paletrix', type: 'Mobile app',
    title: 'A pocket palette that works offline.',
    detail: 'Designers can pull colours from photos, explore combinations and save palettes on their phone, even without an internet connection.',
  },
  {
    slug: 'al-raheem-engineering', name: 'Al Raheem Engineering', type: 'Industrial software',
    title: 'A clearer path from machine specs to a quote.',
    detail: 'Buyers can compare packaging machinery, review specifications and request a quotation for the exact model they need.',
  },
  {
    slug: 'pdfmaster', name: 'PDFMaster', type: 'Document tools',
    title: 'PDF tools that run in the browser.',
    detail: 'People can process a PDF on their own device without uploading the document to a remote server.',
  },
  {
    slug: 'amin-raisat-hosiery', name: 'Amin Raisat Hosiery', type: 'Wholesale & retail',
    title: 'One catalogue for two kinds of buyers.',
    detail: 'A shopper can choose an item and check out. A wholesale buyer can use the same catalogue to request bulk pricing.',
  },
]

export function WorkShowcase() {
  const [index, select] = useState(0)
  const rail = useRef<HTMLDivElement>(null)
  const item = cases[index]
  function choose(i: number) {
    const next = (i+cases.length)%cases.length
    select(next)
    const row = rail.current
    const button = row?.children[next] as HTMLElement | undefined
    if (row && button) row.scrollTo({left:button.offsetLeft-(row.clientWidth-button.offsetWidth)/2,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant':'smooth'})
  }
  const href = item.slug === 'caption-studio' ? '/work/caption-studio' : '/?project=' + item.slug
  return (
    <section className="wrap highlights" id="selected" aria-label="Featured projects">
      <div className="brand-heading">
        <span className="studio-label">Selected projects</span>
        <Link className="line-link" href="/work">All work <Arrow /></Link>
      </div>
        <div className="brand-index" ref={rail} role="group" aria-label="Choose a project">
          {cases.map((project, i) => (
            <button key={project.slug} aria-pressed={i === index} onClick={() => choose(i)}>
              {project.name}
            </button>
          ))}
        </div>
      <div className="spotlight" aria-live="polite">
        <Link className="work-piece" href={href} scroll={false} aria-label={'View ' + item.name + ' case study'}>
          <ProjectPreview key={item.slug} src={'/images/' + item.slug + '.png'} alt={item.name + ' product preview'} sizes="(max-width: 760px) 90vw, (max-width: 1480px) 55vw, 825px" />
          <span><Arrow /></span>
        </Link>
        <div className="case-copy">
          <div className="studio-label">{item.name} · 0{index+1} / 0{cases.length} &nbsp; · &nbsp; {item.type}</div>
          <h2>{item.title}</h2>
          <p>{item.detail}</p>
          <Link className="line-link" href={href} scroll={false}>Read case study <Arrow /></Link>
          <div className="stepper">
            <button aria-label="Previous project" onClick={() => choose(index-1)}><Arrow /></button>
            <button aria-label="Next project" onClick={() => choose(index+1)}><Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

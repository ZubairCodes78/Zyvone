'use client'

import Link from 'next/link'
import { ProjectPreview } from '@/components/ProjectPreview'
import { useState } from 'react'
import { Arrow } from '../ui/Arrow'

const cases = [
  {
    slug: 'wearomnia', name: 'WearOmnia', type: 'Fashion commerce',
    title: 'From Instagram orders to a storefront.',
    detail: 'Orders used to arrive in DMs. Shoppers can now check sizing, choose a collection and place a cash-on-delivery order without creating an account.',
  },
  {
    slug: 'toolmatic', name: 'Toolmatic', type: 'Web platform',
    title: 'Useful tools without a sign-up wall.',
    detail: 'People looking for a quick answer shouldn’t have to create an account first. Toolmatic puts its search and writing tools one click away.',
  },
  {
    slug: 'paletrix', name: 'Paletrix', type: 'Mobile app',
    title: 'A pocket palette that works offline.',
    detail: 'Designers can pull colours from photos, explore combinations and save palettes on their phone, even without an internet connection.',
  },
  {
    slug: 'al-raheem-engineering', name: 'Al Raheem', type: 'Industrial software',
    title: 'A clearer path from machine specs to a quote.',
    detail: 'Buyers can compare packaging machinery, review specifications and request a quotation for the exact model they need.',
  },
]

export function WorkShowcase() {
  const [index, select] = useState(0)
  const item = cases[index]
  const href = '/?project=' + item.slug
  return (
    <section className="wrap highlights" id="selected" aria-label="Featured projects">
      <div className="case-chooser">
        <span className="studio-label">Selected work</span>
        <div role="group" aria-label="Choose a project">
          {cases.map((project, i) => (
            <button key={project.slug} aria-pressed={i === index} onClick={() => select(i)}>
              {project.name}
            </button>
          ))}
        </div>
        <Link className="line-link" href="/work">All work <Arrow /></Link>
      </div>
      <div className="spotlight" aria-live="polite">
        <Link className="work-piece" href={href} scroll={false} aria-label={'View ' + item.name + ' case study'}>
          <ProjectPreview key={item.slug} src={'/images/' + item.slug + '.png'} alt={item.name + ' product preview'} sizes="(max-width: 760px) 90vw, (max-width: 1480px) 55vw, 825px" />
          <span><Arrow /></span>
        </Link>
        <div className="case-copy">
          <div className="studio-label">0{index+1} / 04 &nbsp; · &nbsp; {item.type}</div>
          <h2>{item.title}</h2>
          <p>{item.detail}</p>
          <Link className="line-link" href={href} scroll={false}>Read case study <Arrow /></Link>
          <div className="stepper">
            <button aria-label="Previous project" onClick={() => select((index+cases.length-1)%cases.length)}><Arrow /></button>
            <button aria-label="Next project" onClick={() => select((index+1)%cases.length)}><Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

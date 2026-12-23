'use client'

import { Print } from '@/components/Print'
import React from 'react'
import { Portfolio } from '@/components/Portfolio'
import { FinalCTA } from '@/components/home/FinalCTA'
import { projects } from '@/lib/projects'

export default function WorkPage() {

  const [activeCategory, setActiveCategory] = React.useState<'all' | 'websites' | 'applications' | 'ai-agents'>('all')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.portfolioCategory === activeCategory)

  const counts = {
    all: projects.length,
    websites: projects.filter((p) => p.portfolioCategory === 'websites').length,
    applications: projects.filter((p) => p.portfolioCategory === 'applications').length,
    'ai-agents': projects.filter((p) => p.portfolioCategory === 'ai-agents').length,
  }

  const tabs: {
    key: 'all' | 'websites' | 'applications' | 'ai-agents'
    label: string
    mobileLabel?: string
    count: number
  }[] = [
      { key: 'all', label: 'All work', count: counts.all },
      { key: 'websites', label: 'Websites', count: counts.websites },
      { key: 'applications', label: 'Apps', count: counts.applications },
      { key: 'ai-agents', label: 'AI & automation', mobileLabel: 'AI / AGENTS', count: counts['ai-agents'] },
    ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.zyvone.site',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Work',
        item: 'https://www.zyvone.site/work',
      },
    ],
  }

  return <>
    <div className="wrap inner work-index">
      <header className="print-head">
        <div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
          <div className="studio-label">Portfolio</div>
          <h1>Selected <em>work.</em></h1>
        </div>
        <Print edition={1} />
      </header>
      <nav className="filters" aria-label="Portfolio categories">
        {tabs.map(tab => (
          <button type="button" key={tab.key} aria-pressed={activeCategory===tab.key} onClick={()=>setActiveCategory(tab.key)}>
            {tab.label} <small>{tab.count}</small>
          </button>
        ))}
      </nav>
      <Portfolio items={filteredProjects} />
    </div>
    <FinalCTA />
  </>
}

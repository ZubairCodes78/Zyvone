import React from 'react'
import { Hero } from '@/components/home/Hero'
import { Capabilities } from '@/components/home/Capabilities'
import { WorkShowcase } from '@/components/home/WorkShowcase'
import { Process } from '@/components/home/Process'
import { TeamTeaser } from '@/components/home/TeamTeaser'
import { FinalCTA } from '@/components/home/FinalCTA'

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://zyvone.site/#website',
    name: 'ZYVONE',
    url: 'https://zyvone.site',
    description:
      'ZYVONE designs and builds SaaS platforms, mobile apps, online stores and AI automations for founders.',
    publisher: {
      '@id': 'https://zyvone.site/#organization',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <WorkShowcase />
      <Capabilities />
      <Process />
      <TeamTeaser />
      <FinalCTA />
    </>
  )
}

import { ClientStories } from '@/components/home/ClientStories'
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
    '@id': 'https://www.zyvone.site/#website',
    name: 'ZYVONE',
    url: 'https://www.zyvone.site',
    description:
      'ZYVONE builds SaaS products, mobile apps and online stores for founders. Explore our projects and see how we automate sales, orders and customer support.',
    publisher: {
      '@id': 'https://www.zyvone.site/#organization',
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
      <ClientStories />
      <Process />
      <TeamTeaser />
      <FinalCTA />
    </>
  )
}

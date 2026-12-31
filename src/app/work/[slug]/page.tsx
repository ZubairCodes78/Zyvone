import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Study } from '@/components/Study'
import { stories } from '@/lib/studio'
import Link from 'next/link'
import { getProject, projects } from '@/lib/projects'

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Project Not Found | ZYVONE' }

  const pageTitle = project.slug === 'caption-studio' ? 'AI Caption Generator — ZYVONE Caption Studio case study' : `${project.name} case study`
  const pageDescription = project.slug === 'caption-studio' ? (project.seoDescription ?? stories[project.slug][2]) : stories[project.slug][2]

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: `https://www.zyvone.site/work/${project.slug}` },
    openGraph: {
      title: `${project.name} | ZYVONE Case Study`,
      description: pageDescription,
      url: `https://www.zyvone.site/work/${project.slug}`,
      siteName: 'ZYVONE',
      images: [
        {
          url: `https://www.zyvone.site${project.heroImage}`,
          width: 1200,
          height: project.slug === 'caption-studio' ? 630 : 675,
          alt: project.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | ZYVONE Case Study`,
      description: pageDescription,
      images: [`https://www.zyvone.site${project.heroImage}`],
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const currentIndex = projects.findIndex((p) => p.slug === slug)
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIndex + 1) % projects.length]


  const breadcrumbSchema = {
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
      {
        '@type': 'ListItem',
        position: 3,
        name: project.name || project.shortTitle,
        item: `https://www.zyvone.site/work/${project.slug}`,
      },
    ],
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `https://www.zyvone.site/work/${project.slug}#case-study`,
    name: project.name,
    headline: stories[project.slug][0],
    description: stories[project.slug][2],
    url: `https://www.zyvone.site/work/${project.slug}`,
    image: `https://www.zyvone.site${project.heroImage}`,
    inLanguage: 'en',
    creator: {
      '@id': 'https://www.zyvone.site/#organization',
    },
    publisher: {
      '@id': 'https://www.zyvone.site/#organization',
    },
    ...(project.link ? (project.slug === 'caption-studio' ? { about: { '@type': 'SoftwareApplication', '@id': 'https://captions-zyvone.site/#app', name: project.name, url: project.link } } : { sameAs: project.link }) : {}),
  }

  return (
    <article className="wrap inner study-page">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      <Link className="back" href="/work">← All work</Link>
      <Study project={project} />
      <nav className="study-nav" aria-label="Other projects">
        <Link className="btn-ghost" href={'/work/'+prevProject.slug}>← Previous project</Link>
        <Link className="btn-ghost" href={'/work/'+nextProject.slug}>Next project →</Link>
      </nav>
    </article>
  )
}

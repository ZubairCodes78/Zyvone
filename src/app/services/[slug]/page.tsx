import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ServiceDetailView } from '@/components/services/ServiceDetailView'
import { getAllServices, getServiceBySlug } from '@/lib/services'
import { offers } from '@/lib/studio'

export async function generateStaticParams() {
  const allServices = getAllServices()
  return allServices.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: service.title,
    description: offers[service.slug][0],
    alternates: {
      canonical: `https://www.zyvone.site/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ZYVONE`,
      description: offers[service.slug][0],
      url: `https://www.zyvone.site/services/${service.slug}`,
      siteName: 'ZYVONE',
    },
  }
}

export default async function DynamicServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    notFound()
  }

  return <ServiceDetailView service={service} />
}

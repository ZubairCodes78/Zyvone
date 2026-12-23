import { LegalDocument } from '@/components/legal/LegalDocument'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'ZYVONE terms of service outlining our client engagement terms, intellectual property, and engineering services agreements.',
  alternates: {
    canonical: 'https://www.zyvone.site/terms',
  },
}

const sections = [
  {
    "title": "Acceptance of Terms",
    "text": "By accessing or using ZYVONE's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."
  },
  {
    "title": "Services",
    "text": "ZYVONE provides digital product and software technology services including SaaS engineering, custom software development, web applications, and autonomous AI systems. Specific deliverables, architecture, and timelines are governed by mutual project agreements."
  },
  {
    "title": "Payment Terms",
    "text": "Payment terms will be specified in each project agreement. Deposits are required to begin work. Final payments are due upon project completion before final deliverables are released."
  },
  {
    "title": "Intellectual Property",
    "text": "Upon full payment, all final deliverables become your property. ZYVONE retains rights to its proprietary processes, tools, and frameworks used in the project."
  },
  {
    "title": "Limitation of Liability",
    "text": "ZYVONE shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services."
  },
  {
    "title": "Contact",
    "text": "For questions about these Terms of Service, contact us at hello@zyvone.site"
  }
]

export default function Terms() {
  return <LegalDocument kind="terms" sections={sections} />
}

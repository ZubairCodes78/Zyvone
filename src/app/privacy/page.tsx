import { LegalDocument } from '@/components/legal/LegalDocument'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'ZYVONE privacy policy outlining our principles on data collection, privacy-first processing, and client data protection.',
  alternates: {
    canonical: 'https://www.zyvone.site/privacy',
  },
}

const sections = [
  {
    "title": "Information We Collect",
    "text": "We collect information you provide directly to us when you fill out our contact form, book a call, or communicate with us. This may include your name, email address, company name, and project details."
  },
  {
    "title": "How We Use Your Information",
    "text": "We use the information you provide to respond to your inquiries, schedule calls, and provide services you request. We do not sell your personal information to third parties."
  },
  {
    "title": "Data Security",
    "text": "We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is completely secure."
  },
  {
    "title": "Contact Us",
    "text": "If you have questions about this Privacy Policy, please contact us at hello@zyvone.site"
  }
]

export default function Privacy() {
  return <LegalDocument kind="privacy" sections={sections} />
}

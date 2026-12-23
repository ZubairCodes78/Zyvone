import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - Page not found | ZYVONE',
  description: 'Check the link or explore our services to find what you need.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="pt-[140px] md:pt-[200px] pb-32 px-6 md:px-12 text-center max-w-[var(--max-w-hero)] mx-auto flex flex-col items-center">
      <span className="eyebrow-mono mb-4 text-[12px] text-black">
        404
      </span>

      <h1
        className="font-sans font-semibold text-[var(--text-primary)] tracking-[-0.02em] leading-[1.05] mb-6"
        style={{ fontSize: 'var(--fs-h1)' }}
      >
        Page not found
      </h1>

      <p className="font-sans text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-relaxed max-w-[480px] mb-10">
        Check the link or explore our services to find what you need.
      </p>

      <div className="btn-row justify-center">
        <Link href="/" className="btn-primary">
          <span>Back home</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/services" className="btn-ghost">
          <span>Explore services</span>
        </Link>
      </div>
    </div>
  )
}

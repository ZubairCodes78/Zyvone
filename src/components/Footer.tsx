import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { agencySocials } from '@/lib/socials'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
      <div className="max-w-[var(--max-w-content)] mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-16">
        {/* Top Two-Row / Two-Column Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
          {/* Left Block */}
          <div className="md:col-span-6 flex flex-col justify-start">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3 group focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded">
              <Image
                src="/brand-mark.png"
                alt="ZYVONE"
                width={28}
                height={28}
                className="brightness-0 transition-opacity group-hover:opacity-80"
              />
              <span className="font-sans font-bold text-[18px] tracking-[0.05em] text-[var(--text-primary)]">
                ZYVONE
              </span>
            </Link>
            <p className="font-sans text-[14px] text-[var(--text-tertiary)] max-w-[320px] leading-relaxed">
              SaaS, AI automation and commerce platforms for founders.
            </p>
          </div>

          {/* Right Block — Social Handles */}
          <div className="md:col-span-6 flex flex-col md:items-end justify-start">
            <span className="eyebrow-mono mb-4 text-[11px]">Connect With Us</span>
            <div className="flex flex-wrap items-center gap-5">
              <a className="text-sm font-medium py-3 hover:underline" href="https://wa.me/923167697273" target="_blank" rel="noopener noreferrer">WhatsApp →</a>
              <a
                href={agencySocials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] py-1 md:py-0"
                aria-label="ZYVONE Instagram"
              >
                <span>Instagram</span>
                <span className="text-[var(--text-tertiary)]">→</span>
              </a>
              <a
                href={agencySocials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] py-1 md:py-0"
                aria-label="Visit ZYVONE on Facebook"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook</span>
                <span className="text-[var(--text-tertiary)]">→</span>
              </a>
              <a
                href={agencySocials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] py-1 md:py-0"
                aria-label="ZYVONE X"
              >
                <span>X</span>
                <span className="text-[var(--text-tertiary)]">→</span>
              </a>
              <a
                href={agencySocials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] py-1 md:py-0"
                aria-label="ZYVONE LinkedIn"
              >
                <span>LinkedIn</span>
                <span className="text-[var(--text-tertiary)]">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2 Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 py-10 border-b border-[var(--border)]">
          {/* Column A */}
          <div className="md:col-span-6">
            <span className="eyebrow-mono mb-4 block text-[11px]">Overview</span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              <li>
                <Link href="/work" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/story" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                  Story
                </Link>
              </li>
              <li>
                <Link href="/journal" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column B */}
          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <div className="md:w-full md:max-w-[340px]">
              <span className="eyebrow-mono mb-4 block text-[11px] md:text-right">Company & Legal</span>
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5 md:justify-end">
                <li>
                  <Link href="/social" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Social
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="font-sans text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[12px] text-[var(--text-tertiary)]">
          <p>© 2026 ZYVONE</p>
          <p>Lahore, Pakistan</p>
        </div>
      </div>
    </footer>
  )
}

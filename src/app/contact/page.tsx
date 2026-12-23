'use client'

import { Print } from '@/components/Print'
import { SocialIcon } from '@/components/ui/SocialIcon'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useForm, SubmitHandler } from 'react-hook-form'
import { Arrow } from '@/components/ui/Arrow'

interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  primaryNeed: string
  budgetNote: string
  message: string
}

export default function ContactPage() {
  const [draft, setDraft] = useState('')
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },

  } = useForm<ContactFormData>({
    defaultValues: {
      primaryNeed: 'Build a software system',
      budgetNote: 'Not sure yet',
    },
  })

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get('service')
    if (!service) return
    const labels: Record<string,string> = {
      'ai-automation':'AI & Workflow Automation', 'ai-agent-development':'AI & Workflow Automation',
      'ai-development':'AI & Workflow Automation', 'business-automation':'AI & Workflow Automation',
      'saas-development':'Digital Platform / SaaS', 'saas-mvp-development':'Digital Platform / SaaS',
      'ecommerce-development':'E-commerce & Commerce Systems', 'web-application-development':'Full-stack Web Application',
    }
    if (/^[a-z-]{1,50}$/.test(service)) {
      setValue('primaryNeed', labels[service] || 'Build a software system')
      setValue('message', 'I’m interested in ' + service.replaceAll('-', ' ').replace('saas','SaaS').replace('ai ', 'AI ').replace('ui ux', 'UI/UX') + '. ')
    }
  }, [setValue])

  const onSubmit: SubmitHandler<ContactFormData> = data => {
    setDraft([
      'Hi ZYVONE,',
      data.message.trim(),
      'Project: ' + data.primaryNeed,
      'Budget: ' + data.budgetNote,
      data.company && 'Company: ' + data.company,
      data.name + ' · ' + data.email,
      data.phone,
    ].filter(Boolean).join('\n\n'))
  }

  return (
    <div className="wrap inner contact">
      {/* Header */}
      <section className="print-head mb-10 pb-10 border-b border-[var(--border)]"><div>
        <span className="eyebrow-label block mb-4">START A PROJECT</span>
        <h1
          className="font-sans font-bold text-[var(--text-primary)] tracking-tight leading-[1.08] mb-6"
          style={{ fontSize: 'var(--fs-h1)' }}
        >
          Tell us about your{' '}
          <span className="font-serif-accent">
            project.
          </span>
        </h1>
        <p className="font-sans text-[var(--text-secondary)] text-[17px] md:text-[19px] leading-[1.6]">
          Contact Zubair directly or prepare a project brief below. You’ll review it before sending it by email or WhatsApp.
        </p></div><Print edition={3} />
      </section>

      {/* Grid Layout: Channels on Left | Form on Right */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (5/12): Direct Channels — email first, then WhatsApp at equal weight, then call */}
          <div className="lg:col-span-5 space-y-5">

            {/* Primary: Email */}
            <a
              href="mailto:zubair@zyvone.site"
              className="card-surface p-7 block group"
              aria-label="Email us at zubair@zyvone.site"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="eyebrow-label text-[11px] text-[var(--accent)]">Email</span>
                <span className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors duration-200">→</span>
              </div>
              <p className="font-sans font-semibold text-[18px] text-[var(--text-primary)] mb-1">
                zubair@zyvone.site
              </p>
              <p className="font-sans text-[13px] text-[var(--text-secondary)] leading-relaxed">
                Send a project outline, reference links or a proposal request.
              </p>
            </a>

            {/* WhatsApp — equal weight, context: direct/Pakistan-friendly */}
            <a
              href="https://wa.me/923167697273"
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface p-7 block group"
              aria-label="Message on WhatsApp — +92 316 7697273"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="eyebrow-label text-[11px] text-[var(--text-secondary)]"><SocialIcon name="WhatsApp" /> WhatsApp</span>
                <span className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors duration-200">→</span>
              </div>
              <p className="font-sans font-semibold text-[18px] text-[var(--text-primary)] mb-1">
                +92 316 7697273
              </p>
              <p className="font-sans text-[13px] text-[var(--text-secondary)] leading-relaxed">
                Share a quick question or talk through your project in chat.
              </p>
            </a>

            {/* Discovery Call */}
            <div className="card-surface p-7">
              <span className="eyebrow-label text-[11px] text-[var(--text-tertiary)] block mb-2">LIVE CALL</span>
              <p className="font-sans font-semibold text-[18px] text-[var(--text-primary)] mb-1">
                15-Min Discovery Call
              </p>
              <p className="font-sans text-[13px] text-[var(--text-secondary)] mb-4 leading-relaxed">
                Talk through your priorities with a founder.
              </p>
              <Link
                href="/book-call"
                className="font-sans text-[13px] font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1.5 transition-colors duration-200"
              >
                <span>Request a call</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Column (7/12): Intake Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[var(--border)] p-5 md:p-10">
            <h2 className="text-3xl font-bold mb-6">Project brief</h2>
            {draft ? (
              <div className="space-y-5 scroll-mt-28" aria-live="polite" ref={node => { node?.scrollIntoView({ block: "start" }) }}>
                <p>Review your brief, then choose an app and press Send there.</p>
                <pre className="font-sans text-sm whitespace-pre-wrap break-words bg-[var(--bg)] p-4 rounded-xl">{draft}</pre>
                <div className="flex flex-wrap gap-3">
                  <a href={`mailto:zubair@zyvone.site?subject=Project%20brief&body=${encodeURIComponent(draft)}`} className="btn-primary">Open email <Arrow /></a>
                  <a href={`https://wa.me/923167697273?text=${encodeURIComponent(draft)}`} className="btn-ghost" target="_blank" rel="noopener noreferrer"><SocialIcon name="WhatsApp" />Open WhatsApp</a>
                </div>
                <button type="button" className="underline cursor-pointer" onClick={() => setDraft('')}>Edit brief</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="eyebrow-label block mb-2 text-[11px]">
                      NAME *
                    </label>
                    <input maxLength={100}
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      className="form-field"
                      aria-required="true"
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      {...register('name', { required: 'Name is required' })}
                    />
                    {errors.name && (
                      <span id="contact-name-error" role="alert" className="font-mono text-[11px] text-[#aa2439] mt-1.5 block">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="eyebrow-label block mb-2 text-[11px]">
                      EMAIL *
                    </label>
                    <input maxLength={100}
                      id="contact-email"
                      type="email"
                      placeholder="name@company.com"
                      autoComplete="email"
                      className="form-field"
                      aria-required="true"
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email',
                        },
                      })}
                    />
                    {errors.email && (
                      <span id="contact-email-error" role="alert" className="font-mono text-[11px] text-[#aa2439] mt-1.5 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="eyebrow-label block mb-2 text-[11px]">
                      PHONE (OPTIONAL)
                    </label>
                    <input maxLength={100}
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      autoComplete="tel"
                      className="form-field"
                      {...register('phone')}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="eyebrow-label block mb-2 text-[11px]">
                      COMPANY / PROJECT
                    </label>
                    <input maxLength={100}
                      id="contact-company"
                      type="text"
                      placeholder="Company or venture name"
                      autoComplete="organization"
                      className="form-field"
                      {...register('company')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-need" className="eyebrow-label block mb-2 text-[11px]">
                    WHAT ARE YOU BUILDING? *
                  </label>
                  <select
                    id="contact-need"
                    className="form-field"
                    aria-required="true"
                    {...register('primaryNeed', { required: true })}
                  >
                    <option value="Build a software system">Software system / platform</option>
                    <option value="AI & Workflow Automation">AI &amp; workflow automation</option>
                    <option value="Full-stack Web Application">Full-stack web application</option>
                    <option value="E-commerce & Commerce Systems">E-commerce &amp; commerce systems</option>
                    <option value="Digital Platform / SaaS">Digital platform / SaaS</option>
                    <option value="Other Technical Challenge">Other technical challenge</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="eyebrow-label block mb-2 text-[11px]">
                    ESTIMATED BUDGET *
                  </label>
                  <select
                    id="contact-budget"
                    className="form-field"
                    aria-required="true"
                    {...register('budgetNote', { required: true })}
                  >
                    <option value="$3k – $7k">$3,000 – $7,000 — MVP / validation scope</option>
                    <option value="$7k – $15k">$7,000 – $15,000 — Production-ready system</option>
                    <option value="$15k – $40k">$15,000 – $40,000 — Full-scale platform build</option>
                    <option value="$40k – $100k">$40,000 – $100,000 — Enterprise infrastructure</option>
                    <option value="$100k+">$100,000+ — Strategic long-term engagement</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="eyebrow-label block mb-2 text-[11px]">
                    PROJECT SCOPE &amp; OBJECTIVES *
                  </label>
                  <textarea maxLength={900}
                    id="contact-message"
                    rows={4}
                    placeholder="Describe what you're building, the current bottlenecks, and your ideal timeline..."
                    className="form-field resize-none"
                    aria-required="true"
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    {...register('message', { required: 'Please describe your project' })}
                  />
                  {errors.message && (
                    <span id="contact-message-error" role="alert" className="font-mono text-[11px] text-[#aa2439] mt-1.5 block">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full">Review brief <Arrow /></button>
              </form>
            )}
          </div>
        </div>
    </div>
  )
}

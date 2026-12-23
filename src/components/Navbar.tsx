'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Arrow } from './ui/Arrow'

const links = [
  ['Work', '/work'], ['Services', '/services'], ['About', '/about'],
  ['Story', '/story'], ['Journal', '/journal'], ['Social', '/social'],
]

export default function Navbar() {
  const path = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  useEffect(() => { menu.current?.close() }, [path])
  useEffect(() => {
    const desktop = matchMedia('(min-width: 961px)')
    const reset = () => { if (desktop.matches) menu.current?.close() }
    desktop.addEventListener('change', reset)
    return () => desktop.removeEventListener('change', reset)
  }, [])

  const items = links.map(([label, href]) => (
    <Link href={href} key={href} onClick={() => menu.current?.close()}
      aria-current={path === href ? 'page' : undefined}>{label}</Link>
  ))

  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <Link href="/" className="wordmark" aria-label="ZYVONE home">
          <Image src="/favicon.png" width={40} height={40} className="brightness-0" alt="" />
          ZYVONE
        </Link>
        <nav aria-label="Main navigation">{items}</nav>
        <Link className="ink-link" href="/contact">Start a project <Arrow /></Link>
        <button className="menu-trigger" aria-label="Open navigation menu" aria-controls="mobile-nav" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <svg width="24" height="24" aria-hidden><path d="M2 8h20M2 16h20" stroke="currentColor" strokeWidth="2"/></svg>
        </button>
      </div>
      <dialog id="mobile-nav" aria-label="Navigation menu" ref={menu}>
        <div className="wrap">
          <button aria-label="Close navigation menu" onClick={() => menu.current?.close()}>Close ×</button>
          <nav aria-label="Mobile navigation">{items}<Link href="/contact" onClick={() => menu.current?.close()}>Contact</Link></nav>
        </div>
      </dialog>
    </header>
  )
}

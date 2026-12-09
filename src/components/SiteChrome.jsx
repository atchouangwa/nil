import React from 'react'
import Brand from './Brand'
import { OPENING, BLOCKS, OPERATOR } from './disclosures'
import { ArrowRight } from '@phosphor-icons/react'

export function Header({ compact = false }) {
  return (
    <header className={`site-header ${compact ? 'compact' : ''}`}>
      <div className="shell header-inner">
        <Brand />
        <a className="nav-link" href="/apply">Apply now <ArrowRight size={16} weight="bold" /></a>
      </div>
    </header>
  )
}

export function Footer({ hideLink = false }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand inverse />
          <p className="footer-copy">Build your brand beyond the game.</p>
        </div>
        
      </div>
      <div className="shell nil-disclosures">
        <p>{OPENING}</p>
        {BLOCKS.map(([h, t]) => <p key={h}><strong>{h.toUpperCase()}:</strong> {t}</p>)}
        <p>{OPERATOR}</p>
        {!hideLink && <nav aria-label="Legal"><a href="/disclosures">Disclosures</a></nav>}
        <p className="nil-copyright">Copyright {new Date().getFullYear()} © NIL Playbook. All rights reserved.</p>
      </div>
    </footer>
  )
}

export function DisclosuresPage() {
  return (
    <>
      <Header compact />
      <main className="shell nil-disclosures-page">
        <a className="nil-back" href="/">← Back</a>
        <h1>Disclosures</h1>
        <p>These disclosures apply to every page of this site and to the NIL Deal Accelerator program.</p>
      </main>
      <Footer hideLink />
    </>
  )
}

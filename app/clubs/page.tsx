'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { gsap } from 'gsap';

const facebookUrl = 'https://www.facebook.com/technobitsclub';

export default function ClubsPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.clubs-nav', { y: -30, opacity: 0, duration: .7 })
        .from('.clubs-kicker, .clubs-title, .clubs-copy, .clubs-actions', { y: 28, opacity: 0, duration: .7, stagger: .08 }, '-=.3')
        .from('.club-feature', { y: 50, opacity: 0, duration: .9 }, '-=.35');
      gsap.to('.club-orbit', { rotation: 360, duration: 24, repeat: -1, ease: 'none' });
      gsap.to('.club-dot', { y: -16, x: 8, duration: 2.8, repeat: -1, yoyo: true, stagger: .2, ease: 'sine.inOut' });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="clubs-page">
      <header className="clubs-nav">
        <Link href="/" className="club-brand" aria-label="Back to ZDSPGC Aurora home">
          <img className="club-brand-logo" src="/zdspgc-logo-transparent.png" alt="ZDSPGC logo" />
          <span><strong>ZDSPGC</strong><small>AURORA CAMPUS</small></span>
        </Link>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/#programs">Programs</Link>
          <Link href="/#campus">Campus</Link>
          <Link className="active" href="/clubs">Clubs</Link>
        </nav>
        <a className="club-nav-button" href={facebookUrl} target="_blank" rel="noreferrer">TechnoBits ↗</a>
      </header>

      <section className="clubs-hero">
        <div className="club-architectural" aria-hidden="true"><span /><span /><span /></div>
        <div className="club-orbit" aria-hidden="true" />
        <div className="club-dot-field" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => <i className="club-dot" key={i} style={{ '--left': `${8 + i * 7.5}%`, '--top': `${15 + (i % 4) * 18}%` } as React.CSSProperties} />)}
        </div>
        <div className="clubs-hero-copy">
          <p className="clubs-kicker">04 — STUDENT ORGANIZATIONS</p>
          <h1 className="clubs-title">CLUBS<br /><em>&amp; COMMUNITY.</em></h1>
          <p className="clubs-copy">The people, ideas, and organizations that give campus life its character. Explore student-led communities at ZDSPGC Aurora Campus.</p>
          <div className="clubs-actions">
            <a className="green-btn" href="#technobits">Explore TechnoBits <span>↓</span></a>
            <Link className="outline-btn" href="/">← Back Home</Link>
          </div>
        </div>
        <div className="clubs-hero-number"><small>FEATURED</small><strong>01</strong><span>TECH<br />COMMUNITY</span></div>
      </section>

      <section className="clubs-intro">
        <div className="intro-mark">CLUBS<br /><span>01</span></div>
        <div><p className="eyebrow">A PLACE TO BELONG</p><h2>Ideas become<br /><em>something real.</em></h2></div>
        <p>Student organizations create space for collaboration, creativity, leadership, technology, sports, culture, and service. This page will grow as more official Aurora Campus organizations are verified and added.</p>
      </section>

      <section className="technobits-section" id="technobits">
        <div className="technobits-label"><span>01</span><p>FEATURED CLUB</p></div>
        <article className="club-feature">
          <div className="tech-visual">
            <div className="tech-grid" /><div className="tech-ring ring-one" /><div className="tech-ring ring-two" />
            <div className="tech-logo-frame"><img src="/technobits-logo-transparent.png" alt="TechnoBits logo" /></div>
            <span className="tech-code">TECHNOBITS<br />AURORA</span>
          </div>
          <div className="tech-copy">
            <p className="eyebrow">ZDSPGC AURORA CAMPUS</p><h2>TechnoBits</h2><div className="tech-line" />
            <p className="tech-description">A featured technology-focused student community for people who enjoy building, exploring, creating, and solving problems with technology.</p>
            <div className="tech-meta"><span>TECHNOLOGY</span><span>INNOVATION</span><span>CREATIVITY</span></div>
            <a className="green-btn tech-facebook" href={facebookUrl} target="_blank" rel="noreferrer">Visit TechnoBits on Facebook <span>↗</span></a>
            <p className="tech-note">The button opens the club&apos;s Facebook page in a new tab. Officers are intentionally not listed here.</p>
          </div>
        </article>
      </section>

      <section className="clubs-future">
        <div><p className="eyebrow">MORE TO COME</p><h2>More clubs.<br /><em>More voices.</em></h2></div>
        <p>Additional official organizations can be added here later with their own identity cards, activities, photos, and external page links.</p>
      </section>

      <footer className="clubs-footer">
        <Link href="/" className="club-brand"><img className="club-brand-logo" src="/zdspgc-logo-transparent.png" alt="ZDSPGC logo" /><span><strong>ZDSPGC</strong><small>AURORA CAMPUS</small></span></Link>
        <span>STUDENT LIFE / CLUBS</span>
        <a href={facebookUrl} target="_blank" rel="noreferrer">TECHNOBITS FACEBOOK ↗</a>
      </footer>
    </main>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { gsap } from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Program = {
  no: string;
  code: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  className: string;
  theme: string;
  focus: string[];
};

const programs: Program[] = [
  {
    no: '01',
    code: 'BSCRIM',
    title: 'Bachelor of Science in Criminology',
    short: '',
    description:
      'A path for students interested in public safety, investigation, law enforcement, and community protection.',
    icon: '◈',
    className: 'program-a',
    theme: 'justice',
    focus: ['Public Safety', 'Investigation', 'Leadership'],
  },
  {
    no: '02',
    code: 'BSIS',
    title: 'Bachelor of Science in Information Systems',
    short: 'Technology • Systems • Innovation',
    description:
      'Build digital solutions through systems analysis, software, data, and technology.',
    icon: '</>',
    className: 'program-feature',
    theme: 'digital',
    focus: ['Systems Analysis', 'Technology', 'Innovation'],
  },
  {
    no: '03',
    code: 'BSBIO',
    title: 'Bachelor of Science in Biology',
    short: '',
    description:
      'Explore living systems through scientific thinking, laboratory work, research, and environmental understanding.',
    icon: '✣',
    className: 'program-c',
    theme: 'life',
    focus: ['Life Science', 'Research', 'Environment'],
  },
  {
    no: '04',
    code: 'BSA',
    title: 'Bachelor of Science in Agriculture',
    short: '',
    description:
      'Develop practical knowledge for agriculture, production, sustainability, and rural development.',
    icon: '⌁',
    className: 'program-d',
    theme: 'earth',
    focus: ['Production', 'Sustainability', 'Rural Development'],
  },
  {
    no: '05',
    code: 'BPEd',
    title: 'Bachelor of Physical Education',
    short: '',
    description:
      'Develop movement, teaching, coaching, fitness, and leadership skills.',
    icon: '↗',
    className: 'program-e',
    theme: 'motion',
    focus: ['Movement', 'Health', 'Coaching'],
  },
  {
    no: '06',
    code: 'BTVTED',
    title: 'Bachelor of Technical-Vocational Teacher Education',
    short: '',
    description:
      'Prepare to teach practical, technical, and vocational skills with purpose.',
    icon: '▦',
    className: 'program-wide',
    theme: 'skills',
    focus: ['Technical Skills', 'Teaching', 'Practice'],
  },
];

export default function Home() {
  const page = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Program | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: {
          ease: 'power4.out',
        },
      });

      intro
        .from('.topbar', {
          y: -40,
          opacity: 0,
          duration: 0.9,
        })
        .from(
          '.hero-kicker',
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          '-=.35'
        )
        .from(
          '.hero-word',
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
          },
          '-=.25'
        )
        .from(
          '.hero-copy, .hero-actions, .hero-side-card',
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=.5'
        );

      gsap.to('.hero-photo', {
        scale: 1.09,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.orbit', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.leaf-dot', {
        y: -20,
        x: 10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 55,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
          },
        });
      });

      gsap.from('.program-card', {
        y: 70,
        opacity: 0,
        rotate: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.program-bento',
          start: 'top 78%',
        },
      });

      gsap.to('.hero-photo-wrap', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          scrub: 1,
        },
      });

      gsap.to('.about-photo', {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-showcase',
          scrub: 1,
        },
      });
    }, page);

    return () => ctx.revert();
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });

    setMenuOpen(false);
  };

  return (
    <main ref={page}>
      <section className="hero" id="home">
        <div
          className="hero-architectural"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo" />
        </div>

        <div className="hero-white-fade" />

        <div className="hero-green-wash" />

        <div className="orbit" aria-hidden="true" />

        <div className="leaf-field" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <i
              className="leaf-dot"
              key={i}
              style={
                {
                  '--left': `${5 + i * 6.5}%`,
                  '--top': `${15 + (i % 5) * 15}%`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <header className="topbar">
          <button
            className="brand"
            onClick={() => go('home')}
            aria-label="ZDSPGC Aurora Campus home"
          >
            <img
              className="brand-logo"
              src="/zdspgc-logo-transparent.png"
              alt="ZDSPGC logo"
            />

            <span>
              <strong>ZDSPGC</strong>
              <small>AURORA CAMPUS</small>
            </span>
          </button>

          <nav className={menuOpen ? 'nav open' : 'nav'}>
            {[
              'home',
              'about',
              'programs',
              'campus',
              'highlights',
            ].map((item) => (
              <button
                key={item}
                onClick={() => go(item)}
              >
                {item === 'home'
                  ? 'Home'
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}

            <a
              className="nav-clubs-link"
              href="/clubs"
            >
              CLUBS ↗
            </a>
          </nav>

          <button
            className="top-cta"
            onClick={() => go('programs')}
          >
            Explore Programs <b>↗</b>
          </button>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </header>

        <div className="hero-content">
          <div className="hero-kicker">
            <span /> ZAMBOANGA DEL SUR PROVINCIAL GOVERNMENT COLLEGE
          </div>

          <div className="hero-heading">
            <div className="clip">
              <h1 className="hero-word">
                ZDSPGC
              </h1>
            </div>

            <div className="clip">
              <h2 className="hero-word">
                AURORA <em>CAMPUS</em>
              </h2>
            </div>
          </div>

          <div className="hero-principle">
            KNOWLEDGE <span>•</span> PURPOSE <span>•</span> SERVICE
          </div>

          <p className="hero-copy">
            A modern public college experience rooted in community,
            practical learning, and the future of Zamboanga del Sur.
          </p>

          <div className="hero-actions">
            <button
              className="green-btn"
              onClick={() => go('programs')}
            >
              Explore Programs <span>→</span>
            </button>

            <button
              className="outline-btn"
              onClick={() => go('campus')}
            >
              <i>↗</i> Discover Campus
            </button>
          </div>
        </div>

        <div className="hero-side-card">
          <small>EST.</small>
          <strong>2012</strong>
          <span>
            ZDSPGC
            <br />
            AURORA
          </span>
        </div>

        <div className="hero-bottom">
          <span>01 / 05</span>

          <div className="hero-line">
            <i />
          </div>

          <button onClick={() => go('programs')}>
            SCROLL TO EXPLORE <b>↓</b>
          </button>
        </div>
      </section>

      <section className="intro" id="about">
        <div className="intro-mark reveal">
          ZDSPGC
          <br />
          <span>01</span>
        </div>

        <div className="intro-copy reveal">
          <p className="eyebrow">
            THE COLLEGE
          </p>

          <h2>
            Education with a <em>reason.</em>
          </h2>

          <p>
            ZDSPGC Aurora Campus brings higher education closer to
            the community of Aurora, Zamboanga del Sur. Our public
            college showcase connects students with academic paths
            designed around knowledge, practical skills, service,
            and opportunity.
          </p>

          <button
            className="under-btn"
            onClick={() => go('programs')}
          >
            Discover our programs <span>↗</span>
          </button>
        </div>

        <div className="intro-mini reveal">
          <span>6</span>

          <small>
            ACADEMIC
            <br />
            PROGRAMS
          </small>

          <div />
        </div>
      </section>

      <section
        className="program-section"
        id="programs"
      >
        <div className="program-heading reveal">
          <div>
            <p className="eyebrow">
              02 — ACADEMIC PROGRAMS
            </p>

            <h2>
              Choose your path.
              <br />
              <em>Shape your future.</em>
            </h2>
          </div>

          <p className="heading-note"></p>
        </div>

        <div className="program-bento">
          {programs.map((p) => (
            <button
              className={`program-card ${p.className}`}
              key={p.code}
              onClick={() => setSelected(p)}
            >
              <span className="card-no">
                {p.no}
              </span>

              <span
                className={`card-visual ${p.theme}`}
                aria-hidden="true"
              >
                <span className="visual-core">
                  {p.icon}
                </span>

                <i />
                <i />
                <i />
              </span>

              <span className="card-icon">
                {p.icon}
              </span>

              <span className="card-code">
                {p.code}
              </span>

              <h3>
                {p.title}
              </h3>

              <p>
                {p.description}
              </p>

              <span className="card-bottom">
                {p.short}
                <b>↗</b>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section
        className="statement"
        id="highlights"
      >
        <div className="statement-grid reveal">
          <div>
            <p className="eyebrow">
              WHY ZDSPGC?
            </p>

            <h2>
              EXCELLENCE.
              <br />
              <span>OPPORTUNITY.</span>
              <br />
              COMMUNITY.
            </h2>
          </div>

          <div className="statement-copy">
            <p>
              We will keep this area factual and update it with
              verified campus information rather than invented
              marketing claims.
            </p>

            <div className="fact-row">
              <div>
                <strong>06</strong>
                <small>PROGRAMS</small>
              </div>

              <div>
                <strong>2026</strong>
                <small>CURRENT INTAKE</small>
              </div>

              <div>
                <strong>01</strong>
                <small>AURORA CAMPUS</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-showcase"
        id="campus"
      >
        <div className="showcase-head reveal">
          <div>
            <p className="eyebrow">
              03 — CAMPUS LIFE
            </p>

            <h2>
              More than a campus.
              <br />
              <em>It is a beginning.</em>
            </h2>
          </div>
        </div>

        <div className="showcase-frame reveal">
          <div className="about-photo" />

          <div className="showcase-overlay">
            <span>01</span>

            <div>
              <strong>ZDSPGC AURORA</strong>

              <small>
                Poblacion, Aurora, Zamboanga del Sur
              </small>
            </div>
          </div>
        </div>
      </section>

      <section
        className="club-home"
        id="clubs"
      >
        <div className="club-home-head reveal">
          <div>
            <p className="eyebrow">
              04 — STUDENT ORGANIZATIONS
            </p>

            <h2>
              People who
              <br />
              <em>build what&apos;s next.</em>
            </h2>
          </div>

          <Link
            className="under-btn"
            href="/clubs"
          >
            Explore all clubs <span>↗</span>
          </Link>
        </div>

        <article className="club-home-card reveal">
          <div className="club-home-logo-wrap">
            <img
              src="/technobits-logo-transparent.png"
              alt="TechnoBits club logo"
              className="club-home-logo"
            />
          </div>

          <div className="club-home-copy">
            <span className="club-home-kicker">
              FEATURED CLUB / ZDSPGC AURORA
            </span>

            <h3>
              TECHNOBITS
            </h3>

            <p>
              Technology, innovation, creativity, and student-led
              problem solving.
            </p>

            <div className="club-home-tags">
              <span>TECHNOLOGY</span>
              <span>INNOVATION</span>
              <span>CREATIVITY</span>
            </div>

            <a
              className="green-btn"
              href="https://www.facebook.com/technobitsclub"
              target="_blank"
              rel="noreferrer"
            >
              Visit Facebook <span>↗</span>
            </a>
          </div>

          <div
            className="club-home-grid"
            aria-hidden="true"
          >
            <i />
            <i />
            <i />
            <i />
          </div>
        </article>
      </section>

      <section className="final-section">
        <div className="final-grid">
          <div className="final-ghost">
            ZDSPGC
          </div>

          <div className="final-content reveal">
            <p className="eyebrow">
              THE NEXT STEP
            </p>

            <h2>
              Your journey
              <br />
              <em>starts here.</em>
            </h2>

            <button
              className="green-btn"
              onClick={() => go('programs')}
            >
              Explore Programs <span>→</span>
            </button>
          </div>

          <div className="final-outline" />
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <img
            src="/zdspgc-logo-transparent.png"
            alt="ZDSPGC logo"
            className="footer-logo"
          />

          <div>
            <strong>ZDSPGC</strong>
            <small>AURORA CAMPUS</small>
          </div>
        </div>

        <p>
          Zamboanga del Sur Provincial Government College —
          Aurora Campus
        </p>

        <button onClick={() => go('home')}>
          Back to top ↑
        </button>
      </footer>

      {selected && (
        <div
          className="modal"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ×
            </button>

            <span className="modal-no">
              {selected.no} / 06
            </span>

            <span className="modal-code">
              {selected.code}
            </span>

            <div className="modal-icon">
              {selected.icon}
            </div>

            <h2>
              {selected.title}
            </h2>

            <p>
              {selected.description}
            </p>

            <div className="modal-rule" />

            <span className="modal-label">
              PROGRAM FOCUS
            </span>

            <div className="focus-tags">
              {selected.focus.map((item) => (
                <span key={item}>
                  {item}
                </span>
              ))}
            </div>

            <span className="modal-label modal-label-2">
              PATHWAY
            </span>

            <strong>
              {selected.short}
            </strong>

            <button
              className="modal-explore"
              onClick={() => setSelected(null)}
            >
              Close <span>×</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
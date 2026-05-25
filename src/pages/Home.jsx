import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import Footer from '../components/Footer'

/* ─── Page transition wrapper ─── */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
}

/* ─── Projects ─── */
const projects = [
  {
    id: 1, title: 'MINISO Perfumes', cat: 'Ad Film', year: '2024',
    grad: 'linear-gradient(135deg, #1a0800 0%, #3d1800 50%, #0a0a06 100%)',
    accent: '#c8622a',
  },
  {
    id: 2, title: "Haldiram's Makhana", cat: 'Commercial', year: '2024',
    grad: 'linear-gradient(135deg, #000d1a 0%, #001533 50%, #070707 100%)',
    accent: '#2a6cb8',
  },
  {
    id: 3, title: 'Spontania Festival', cat: 'Event Film', year: '2023',
    grad: 'linear-gradient(135deg, #0a001a 0%, #1a0033 50%, #080808 100%)',
    accent: '#8b3dc8',
  },
  {
    id: 4, title: 'SBI Brand Campaign', cat: 'Corporate', year: '2023',
    grad: 'linear-gradient(135deg, #001a08 0%, #003318 50%, #050a06 100%)',
    accent: '#2ab860',
  },
]

/* ─── Brands ─── */
const brands = ['SBI', 'HMEL', 'Haldiram\'s', 'MINISO', 'Punjab Agri', 'Govt of India', 'Rural Bank', 'Film Studio', 'SBI', 'HMEL', 'Haldiram\'s', 'MINISO', 'Punjab Agri', 'Govt of India', 'Rural Bank', 'Film Studio']

/* ─── Stats ─── */
const stats = [
  { num: '500+', label: 'Videos Created' },
  { num: '150+', label: '5★ Reviews' },
  { num: '90%', label: 'Satisfaction' },
  { num: '8+', label: 'Years Active' },
]

export default function Home() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <Hero />
      <Ticker />
      <WorkGrid />
      <AboutStrip />
      <StatsBar />
      <MarqueeDivider />
      <BrandsSection />
      <CtaBlock />
      <Footer />
    </motion.div>
  )
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} style={{
      position: 'relative',
      height: '100svh',
      minHeight: 620,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3.5rem)',
    }}>

      {/* Background film reel grid */}
      <FilmReel parallaxY={y} />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 20%, rgba(6,6,6,0.7) 80%, rgba(6,6,6,0.95) 100%)',
      }} />

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: 'linear-gradient(to top, var(--black) 0%, transparent 100%)',
        zIndex: 2,
      }} />

      {/* Content */}
      <motion.div style={{ position: 'relative', zIndex: 3, y, opacity }}>

        {/* Tag line */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            marginBottom: 'clamp(1rem, 2.5vw, 1.8rem)',
          }}
        >
          <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--gold)',
          }}>
            Video Production · Est. 2018
          </span>
        </motion.div>

        {/* Main headline */}
        <div style={{ overflow: 'hidden', marginBottom: '0.2rem' }}>
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(5rem, 14vw, 13rem)',
              lineHeight: 0.88,
              letterSpacing: '0.02em',
              color: 'var(--white)',
            }}
          >
            WE
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '0.2rem' }}>
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(5rem, 14vw, 13rem)',
              lineHeight: 0.88,
              letterSpacing: '0.02em',
              WebkitTextStroke: '1px rgba(245,240,232,0.3)',
              color: 'transparent',
            }}
          >
            CREATE
          </motion.div>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              lineHeight: 0.95,
              color: 'var(--gold)',
            }}
          >
            Stories.
          </motion.div>
        </div>

        {/* Sub row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
              color: 'rgba(245,240,232,0.55)',
              lineHeight: 1.6,
              maxWidth: 400,
              marginBottom: '1.5rem',
            }}>
              From corporate boardrooms to music stages — every frame crafted with intention.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/services" data-cursor="EXPLORE"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                  background: 'var(--gold)', color: 'var(--black)',
                  padding: '0.85rem 2rem', display: 'inline-block',
                  fontWeight: 500,
                  transition: 'background 0.3s, transform 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--white)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                Our Services
              </Link>

              <button data-cursor="PLAY"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                  background: 'transparent', border: '1px solid rgba(245,240,232,0.2)',
                  color: 'rgba(245,240,232,0.7)', padding: '0.85rem 2rem',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem',
                  transition: 'border-color 0.3s, color 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,240,232,0.2)'; e.currentTarget.style.color = 'rgba(245,240,232,0.7)' }}
              >
                <PlayIcon /> Watch Showreel
              </button>
            </div>
          </div>

          {/* Stats mini */}
          <div style={{ display: 'flex', gap: '2rem' }} className="hero-stats">
            {stats.slice(0, 3).map(s => (
              <div key={s.label} style={{ textAlign: 'right' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  color: 'var(--gold)', letterSpacing: '0.03em', lineHeight: 1,
                }}>{s.num}</div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'rgba(245,240,232,0.35)', marginTop: 4,
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute', left: 'clamp(1.5rem, 4vw, 3.5rem)',
          bottom: 'clamp(1.5rem, 3vw, 2.5rem)',
          zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.3)',
          writingMode: 'vertical-rl',
        }}>Scroll</div>
        <div style={{ width: 1, height: 60, background: 'var(--gray-border)', overflow: 'hidden', position: 'relative' }}>
          <motion.div
            style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'var(--gold)' }}
            animate={{ y: ['0%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            initial={{ height: '50%', y: '-100%' }}
          />
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 600px) { .hero-stats { display: none !important; } }
      `}</style>
    </section>
  )
}

/* ─── Film Reel Background ─── */
function FilmReel({ parallaxY }) {
  const cols = [
    { dir: 1, dur: 20, items: 10 },
    { dir: -1, dur: 26, items: 12 },
    { dir: 1, dur: 18, items: 9 },
    { dir: -1, dur: 22, items: 11 },
  ]
  const palettes = [
    ['#1a0800','#2d1400','#0f0600','#3a1a00','#0a0500','#241000'],
    ['#000d1a','#001226','#000a14','#00172e','#000610','#001020'],
    ['#0a001a','#150030','#080015','#1a0040','#050010','#100025'],
    ['#001a08','#002d12','#000f05','#003818','#000a04','#002010'],
  ]

  return (
    <motion.div style={{
      position: 'absolute', inset: 0, zIndex: 1,
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 2, y: parallaxY,
    }}>
      {cols.map((col, ci) => (
        <div key={ci} style={{ overflow: 'hidden', position: 'relative' }}>
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            animate={{ y: col.dir === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
            transition={{ duration: col.dur, repeat: Infinity, ease: 'linear' }}
          >
            {[...Array(col.items * 2)].map((_, i) => (
              <div key={i} style={{
                aspectRatio: '9/14',
                background: palettes[ci][i % palettes[ci].length],
                flexShrink: 0,
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Film perfs */}
                <div style={{
                  position: 'absolute', top: 6, left: 0, right: 0,
                  display: 'flex', gap: 4, padding: '0 4px',
                }}>
                  {[...Array(5)].map((_, pi) => (
                    <div key={pi} style={{
                      width: 8, height: 5,
                      border: '1px solid rgba(255,255,255,0.08)',
                      flexShrink: 0,
                    }} />
                  ))}
                </div>
                {/* Grain sim */}
                <div style={{
                  position: 'absolute', inset: 0,
                  opacity: 0.04 + (i % 4) * 0.02,
                  background: `repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0px, transparent 2px)`,
                }} />
              </div>
            ))}
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}

/* ═══════════════════════════════════════
   TICKER
═══════════════════════════════════════ */
function Ticker() {
  const items = ['CORPORATE VIDEOS', '✦', 'AD FILMS', '✦', 'EVENT COVERAGE', '✦', 'MUSIC VIDEOS', '✦', 'PRODUCT FILMS', '✦', 'TESTIMONIALS', '✦']
  const doubled = [...items, ...items]
  return (
    <div style={{ background: 'var(--gold)', overflow: 'hidden', padding: '0.75rem 0', position: 'relative', zIndex: 10 }}>
      <motion.div
        style={{ display: 'flex', gap: '2.5rem', whiteSpace: 'nowrap' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.68rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--black)', fontWeight: 500, flexShrink: 0,
          }}>{item}</span>
        ))}
      </motion.div>
    </div>
  )
}

/* ═══════════════════════════════════════
   WORK GRID
═══════════════════════════════════════ */
function WorkGrid() {
  return (
    <section style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3.5rem)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Reveal>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.8rem',
              marginBottom: '0.8rem',
            }}>
              <div style={{ width: 28, height: 1, background: 'var(--gold)' }} />
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
                color: 'var(--gold)',
              }}>Selected Work</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 5rem)',
              letterSpacing: '0.03em', lineHeight: 1,
            }}>Featured Projects</h2>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <Link to="/portfolio" data-cursor="ALL"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(245,240,232,0.45)',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              borderBottom: '1px solid rgba(245,240,232,0.15)',
              paddingBottom: 4, transition: 'color 0.3s, border-color 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,240,232,0.45)'; e.currentTarget.style.borderColor = 'rgba(245,240,232,0.15)' }}
          >
            View All
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
              <line x1="2" y1="10" x2="10" y2="2" /><polyline points="4,2 10,2 10,8" />
            </svg>
          </Link>
        </Reveal>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gridTemplateRows: 'auto auto',
        gap: 3,
      }}>
        {projects.map((p, i) => (
          <WorkCard key={p.id} project={p} featured={i === 0} />
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .work-grid-inner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function WorkCard({ project, featured }) {
  const [hovered, setHovered] = useState(false)
  const [ref, inView] = [useRef(null), true]

  return (
    <Reveal delay={featured ? 0 : 0.1} y={30} style={{ gridRow: featured ? 'span 2' : 'auto' }}>
      <motion.div
        ref={ref}
        data-cursor="VIEW"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative',
          overflow: 'hidden',
          aspectRatio: featured ? '4/5' : '4/3',
          background: 'var(--gray)',
          cursor: 'pointer',
        }}
      >
        {/* Background */}
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            background: project.grad,
          }}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Accent glow */}
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(ellipse at 30% 70%, ${project.accent}22 0%, transparent 60%)`,
          }}
          animate={{ opacity: hovered ? 1 : 0.4 }}
          transition={{ duration: 0.6 }}
        />

        {/* Film perforations top */}
        <div style={{
          position: 'absolute', top: 8, left: 0, right: 0,
          display: 'flex', gap: 5, padding: '0 8px',
          zIndex: 2,
        }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{
              width: 9, height: 6,
              border: '1px solid rgba(255,255,255,0.1)',
              flexShrink: 0,
            }} />
          ))}
        </div>

        {/* Overlay */}
        <motion.div
          style={{ position: 'absolute', inset: 0, zIndex: 3 }}
          animate={{
            background: hovered
              ? 'linear-gradient(to top, rgba(6,6,6,0.95) 0%, rgba(6,6,6,0.15) 100%)'
              : 'linear-gradient(to top, rgba(6,6,6,0.85) 0%, transparent 55%)',
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Info */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: 'clamp(1rem, 3vw, 1.8rem)',
          zIndex: 4,
        }}>
          <motion.div
            animate={{ y: hovered ? 0 : 6, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: project.accent, marginBottom: 6,
            }}
          >{project.cat} · {project.year}</motion.div>

          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 3vw, 2.2rem)',
            letterSpacing: '0.04em', color: 'var(--white)', lineHeight: 1,
          }}>{project.title}</div>
        </div>

        {/* Arrow */}
        <motion.div
          style={{
            position: 'absolute', top: 'clamp(1rem, 2vw, 1.5rem)',
            right: 'clamp(1rem, 2vw, 1.5rem)',
            width: 40, height: 40,
            border: '1px solid rgba(245,240,232,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 4,
          }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7, rotate: hovered ? 0 : -45 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--white)" strokeWidth="1.2">
            <line x1="2" y1="12" x2="12" y2="2" /><polyline points="5,2 12,2 12,9" />
          </svg>
        </motion.div>

        {/* Number watermark */}
        <div style={{
          position: 'absolute', bottom: 'clamp(1rem, 2vw, 1.5rem)',
          right: 'clamp(1rem, 2vw, 1.5rem)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(5rem, 10vw, 8rem)',
          color: 'rgba(255,255,255,0.03)',
          lineHeight: 1, zIndex: 2, pointerEvents: 'none',
          letterSpacing: '0.05em',
        }}>
          {String(project.id).padStart(2, '0')}
        </div>
      </motion.div>
    </Reveal>
  )
}

/* ═══════════════════════════════════════
   ABOUT STRIP
═══════════════════════════════════════ */
function AboutStrip() {
  return (
    <section style={{
      background: 'var(--white)',
      color: 'var(--black)',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3.5rem)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative big text */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(6rem, 18vw, 16rem)',
        color: 'rgba(6,6,6,0.03)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        letterSpacing: '0.05em',
      }}>APE MEDIA</div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(2rem, 6vw, 6rem)',
        alignItems: 'center',
        position: 'relative', zIndex: 1,
      }} className="about-grid">
        <Reveal y={40}>
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.8rem',
              marginBottom: '1.2rem',
            }}>
              <div style={{ width: 28, height: 1, background: '#7a6230' }} />
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
                color: '#7a6230',
              }}>Our Story</span>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              lineHeight: 1, color: 'var(--black)',
              letterSpacing: '0.02em',
            }}>
              CRAFTING<br />
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic', fontWeight: 300,
                fontSize: '1em',
                color: '#7a6230',
              }}>Visual</span>
              <br />LEGACIES
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.15} y={30}>
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              lineHeight: 1.85, color: '#333',
              marginBottom: '1.2rem',
            }}>
              Based in Chandigarh, Ape Media is a full-service video production studio delivering cinematic work for brands, institutions, and artists across India.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              lineHeight: 1.85, color: '#555',
              marginBottom: '2rem',
            }}>
              From pre-production scripting to final colour grade, every frame is crafted with intention. We've delivered over 500 videos for 80+ clients — and counting.
            </p>

            <Link to="/about"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                color: '#1a1a1a',
                borderBottom: '1px solid #7a6230', paddingBottom: 4,
                transition: 'gap 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.gap = '1.2rem'}
              onMouseLeave={e => e.currentTarget.style.gap = '0.6rem'}
            >
              Our Story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                <line x1="2" y1="12" x2="12" y2="2" /><polyline points="5,2 12,2 12,9" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

/* ═══════════════════════════════════════
   STATS BAR
═══════════════════════════════════════ */
function StatsBar() {
  return (
    <section style={{
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 4vw, 3.5rem)',
      borderTop: '1px solid var(--gray-border)',
      borderBottom: '1px solid var(--gray-border)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1px',
      }} className="stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              textAlign: 'center',
              borderRight: i < stats.length - 1 ? '1px solid var(--gray-border)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                letterSpacing: '0.02em',
                color: 'var(--gold)',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}>{s.num}</div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.35)',
              }}>{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 640px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  )
}

/* ═══════════════════════════════════════
   MARQUEE DIVIDER
═══════════════════════════════════════ */
function MarqueeDivider() {
  const words = ['INSPIRE', '·', 'CONNECT', '·', 'EDUCATE', '·', 'IMPACT', '·', 'CRAFT', '·', 'VISION', '·']
  const doubled = [...words, ...words]
  return (
    <div style={{
      overflow: 'hidden',
      padding: '2rem 0',
      borderTop: '1px solid var(--gray-border)',
      borderBottom: '1px solid var(--gray-border)',
    }}>
      <motion.div
        style={{ display: 'flex', gap: '3rem', whiteSpace: 'nowrap' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((w, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            color: w === '·' ? 'var(--gold)' : 'rgba(245,240,232,0.06)',
            letterSpacing: '0.06em',
            flexShrink: 0,
          }}>{w}</span>
        ))}
      </motion.div>
    </div>
  )
}

/* ═══════════════════════════════════════
   BRANDS
═══════════════════════════════════════ */
function BrandsSection() {
  return (
    <section style={{ padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 4vw, 3.5rem)' }}>
      <Reveal>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.25)', textAlign: 'center',
          marginBottom: '2.5rem',
        }}>
          Trusted by global brands and agencies
        </p>
      </Reveal>
      <div style={{ overflow: 'hidden' }}>
        <motion.div
          style={{ display: 'flex', gap: '2.5rem', whiteSpace: 'nowrap' }}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {brands.map((b, i) => (
            <div key={i} data-cursor=""
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                letterSpacing: '0.1em',
                color: 'rgba(245,240,232,0.2)',
                padding: '0.45rem 1.4rem',
                border: '1px solid rgba(245,240,232,0.07)',
                flexShrink: 0,
                cursor: 'pointer',
                transition: 'color 0.3s, border-color 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'rgba(200,164,86,0.35)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,240,232,0.2)'; e.currentTarget.style.borderColor = 'rgba(245,240,232,0.07)' }}
            >{b}</div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   CTA BLOCK
═══════════════════════════════════════ */
function CtaBlock() {
  return (
    <section style={{
      padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 4vw, 3.5rem)',
      textAlign: 'center',
      position: 'relative', overflow: 'hidden',
      borderTop: '1px solid var(--gray-border)',
    }}>
      {/* Big bg text */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(6rem, 20vw, 18rem)',
        color: 'rgba(245,240,232,0.02)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        letterSpacing: '0.02em',
      }}>STORIES</div>

      <Reveal>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.63rem', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--gold)',
          }}>Start a project</span>
          <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3.5rem, 9vw, 8.5rem)',
          lineHeight: 0.95, letterSpacing: '0.02em',
          marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
        }}>
          LET'S MAKE<br />
          <span style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic', fontWeight: 300,
            color: 'rgba(245,240,232,0.35)',
          }}>something</span>
          <br />LEGENDARY.
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" data-cursor="LET'S GO"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              background: 'var(--gold)', color: 'var(--black)',
              padding: '1rem 2.5rem', fontWeight: 500,
              transition: 'background 0.3s, transform 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--white)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get a Quote
          </Link>
          <a href="mailto:hello@apemedia.in" data-cursor="EMAIL"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(245,240,232,0.5)',
              border: '1px solid rgba(245,240,232,0.15)',
              padding: '1rem 2.5rem',
              transition: 'border-color 0.3s, color 0.3s',
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,240,232,0.15)'; e.currentTarget.style.color = 'rgba(245,240,232,0.5)' }}
          >
            hello@apemedia.in
          </a>
        </div>
      </Reveal>
    </section>
  )
}

/* ─── Icons ─── */
function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1" />
      <polygon points="6.5,5 11.5,8 6.5,11" fill="currentColor" />
    </svg>
  )
}

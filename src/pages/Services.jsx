import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
}

const services = [
  {
    id: '01', name: 'Corporate Videos',
    tagline: 'Your brand, told cinematically.',
    desc: 'We translate complex organisational stories into clear, compelling visual narratives. From annual report films to internal training modules, every corporate video we produce is built around your brand voice and business objective — not a template.',
    tags: ['Brand Film', 'Internal Comms', 'HR Training', 'CSR Films'],
    accent: '#c8a456',
    icon: <CorpIcon />,
  },
  {
    id: '02', name: 'Ad Films',
    tagline: 'Thirty seconds to change everything.',
    desc: 'Cinematic 30-second spots to full brand campaigns — our ad films are engineered for attention and recall. Concept, casting, production, post — we handle everything and deliver broadcast and digital-ready masters.',
    tags: ['TVC', 'Digital Ad', 'Brand Campaign', 'Social Cuts'],
    accent: '#c8622a',
    icon: <AdIcon />,
  },
  {
    id: '03', name: 'Event Videos',
    tagline: 'Preserve every electric moment.',
    desc: 'We document the energy, emotion, and craft of live events — preserving moments that deserve to be seen again and again. Multi-camera setups, same-day social edits, and full documentary cuts available for any scale.',
    tags: ['Music Festivals', 'Weddings', 'Conferences', 'Launches'],
    accent: '#2a6cb8',
    icon: <EventIcon />,
  },
  {
    id: '04', name: 'Music Videos',
    tagline: 'Sound needs a visual equal.',
    desc: 'Narrative-driven or pure performance — we direct and shoot music videos with the same cinematic approach we bring to every production. Artists get a visual identity as strong as their sound, from indie artists to major label releases.',
    tags: ['Pop', 'Classical', 'Western', 'Fusion'],
    accent: '#8b3dc8',
    icon: <MusicIcon />,
  },
  {
    id: '05', name: 'Product Videos',
    tagline: 'Make them reach for their wallets.',
    desc: 'Scroll-stopping product videos built for conversion. Hero films, 360-degree reveals, lifestyle shoots, and e-commerce content — each crafted to make your product irresistible in the three seconds that matter.',
    tags: ['E-Commerce', 'Lifestyle', 'Unboxing', 'Demo'],
    accent: '#2ab860',
    icon: <ProductIcon />,
  },
  {
    id: '06', name: 'Educational Videos',
    tagline: 'Make learning irresistible.',
    desc: 'Animated explainers, studio-shot instructional content, and documentary-style educational films — crafted for engagement and retention. We make complex subjects accessible without sacrificing production value.',
    tags: ['E-Learning', 'Explainer', 'Documentary', 'Training'],
    accent: '#c82a6a',
    icon: <EduIcon />,
  },
]

const process = [
  {
    num: '01', title: 'Discovery',
    desc: 'We deep-dive into your brand, audience, and goals to build a creative brief that sets every subsequent decision.',
  },
  {
    num: '02', title: 'Pre-Production',
    desc: 'Scripting, storyboarding, location scouting, casting — every detail locked before a camera rolls.',
  },
  {
    num: '03', title: 'Production',
    desc: 'Our crew captures with cinema-grade equipment, directing performance and composition with precision.',
  },
  {
    num: '04', title: 'Post & Delivery',
    desc: 'Edit, colour grade, sound design, and export — delivered in every format you need, on time, every time.',
  },
]

export default function Services() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <ServicesHero />
      <ServicesList />
      <ProcessSection />
      <WhyUsSection />
      <ServicesCta />
      <Footer />
    </motion.div>
  )
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function ServicesHero() {
  return (
    <section style={{
      padding: 'clamp(8rem, 15vw, 13rem) clamp(1.5rem, 4vw, 3.5rem) clamp(4rem, 6vw, 6rem)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Diagonal gold line */}
      <div style={{
        position: 'absolute', top: 0, right: '8%',
        width: '1px', height: '100%',
        background: 'linear-gradient(to bottom, transparent, rgba(200,164,86,0.15) 40%, transparent)',
      }} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: 'clamp(2rem, 5vw, 5rem)',
        alignItems: 'end',
      }} className="sh-grid">

        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.8rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ width: 28, height: 1, background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'var(--gold)',
            }}>What We Do</span>
          </motion.div>

          <div style={{ overflow: 'hidden' }}>
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 10vw, 9rem)',
                lineHeight: 0.9, letterSpacing: '0.02em',
              }}
            >
              OUR
            </motion.h1>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 10vw, 9rem)',
                lineHeight: 0.9, letterSpacing: '0.02em',
                WebkitTextStroke: '1px rgba(245,240,232,0.25)',
                color: 'transparent',
              }}
            >
              CRAFT
            </motion.div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
                lineHeight: 1, color: 'var(--gold)',
              }}
            >
              &amp; Services.
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          style={{ alignSelf: 'end' }}
        >
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
            lineHeight: 1.75,
            color: 'rgba(245,240,232,0.5)',
            marginBottom: '2rem',
          }}>
            Six categories of video production, each executed with the same level of precision, creativity, and craft — no matter the scale or industry.
          </p>

          {/* mini stats */}
          <div style={{ display: 'flex', gap: '2.5rem' }}>
            {[['6', 'Service Types'], ['500+', 'Videos'], ['80+', 'Brands']].map(([n, l]) => (
              <div key={l}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  color: 'var(--gold)', letterSpacing: '0.03em', lineHeight: 1,
                }}>{n}</div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'rgba(245,240,232,0.3)', marginTop: 4,
                }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .sh-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

/* ═══════════════════════════════════════
   SERVICES LIST (ACCORDION)
═══════════════════════════════════════ */
function ServicesList() {
  const [activeId, setActiveId] = useState(null)

  return (
    <section style={{ padding: '0 clamp(1.5rem, 4vw, 3.5rem) clamp(4rem, 8vw, 8rem)' }}>
      {services.map((s, i) => (
        <ServiceRow
          key={s.id}
          service={s}
          index={i}
          isOpen={activeId === s.id}
          onToggle={() => setActiveId(activeId === s.id ? null : s.id)}
        />
      ))}
    </section>
  )
}

function ServiceRow({ service, index, isOpen, onToggle }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Reveal delay={index * 0.05}>
      <motion.div
        style={{
          borderTop: '1px solid',
          borderColor: isOpen ? `${service.accent}44` : 'var(--gray-border)',
          position: 'relative', overflow: 'hidden',
          transition: 'border-color 0.4s',
        }}
        animate={{
          backgroundColor: isOpen ? `${service.accent}08` : hovered ? 'rgba(255,255,255,0.02)' : 'transparent',
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Hover sweep */}
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(to right, ${service.accent}06, transparent)`,
            transformOrigin: 'left',
          }}
          animate={{ scaleX: hovered || isOpen ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Header row */}
        <button
          onClick={onToggle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: '100%', background: 'none', border: 'none',
            cursor: 'pointer', textAlign: 'left',
            padding: 'clamp(1.5rem, 3vw, 2rem) 0',
            display: 'grid',
            gridTemplateColumns: '80px 1fr auto 56px',
            gap: 'clamp(1rem, 2.5vw, 2rem)',
            alignItems: 'center',
          }}
          className="service-btn"
          data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
        >
          {/* Number */}
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.78rem', letterSpacing: '0.2em',
            color: isOpen ? service.accent : 'rgba(245,240,232,0.3)',
            transition: 'color 0.4s',
            paddingLeft: 4,
          }}>{service.id}</span>

          {/* Name + tagline */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 4vw, 3rem)',
              letterSpacing: '0.03em', lineHeight: 1,
              color: isOpen || hovered ? 'var(--white)' : 'rgba(245,240,232,0.8)',
              transition: 'color 0.3s',
            }}>{service.name}</div>
            <AnimatePresence>
              {(hovered || isOpen) && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic', fontWeight: 300,
                    fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                    color: service.accent,
                    marginTop: '0.25rem',
                  }}
                >{service.tagline}</motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Icon */}
          <motion.div
            style={{
              width: 48, height: 48,
              border: '1px solid',
              borderColor: isOpen ? service.accent : 'rgba(245,240,232,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: isOpen ? service.accent : 'rgba(245,240,232,0.3)',
              transition: 'border-color 0.4s, color 0.4s',
              flexShrink: 0,
            }}
            animate={{ rotate: isOpen ? 15 : 0 }}
            transition={{ duration: 0.4 }}
          >
            {service.icon}
          </motion.div>

          {/* Plus/minus */}
          <div style={{
            width: 32, height: 32, flexShrink: 0, marginLeft: 'auto',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
            <div style={{ width: 16, height: 1, background: isOpen ? service.accent : 'rgba(245,240,232,0.4)', transition: 'background 0.3s' }} />
            <motion.div
              style={{
                position: 'absolute',
                width: 1, height: 16,
                background: isOpen ? service.accent : 'rgba(245,240,232,0.4)',
                transition: 'background 0.3s',
              }}
              animate={{ scaleY: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </button>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                paddingLeft: 'clamp(5rem, 10vw, 10rem)',
                paddingBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '2rem',
                alignItems: 'start',
              }} className="service-expanded">
                <div>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                    lineHeight: 1.85, fontWeight: 300,
                    color: 'rgba(245,240,232,0.55)',
                    maxWidth: 540,
                    marginBottom: '1.5rem',
                  }}>{service.desc}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {service.tags.map(t => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35 }}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                          border: `1px solid ${service.accent}55`,
                          color: service.accent,
                          padding: '0.3rem 0.8rem',
                        }}
                      >{t}</motion.span>
                    ))}
                  </div>
                </div>

                <Link to="/contact" data-cursor="START"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                    background: service.accent, color: 'var(--black)',
                    padding: '0.75rem 1.5rem', fontWeight: 500,
                    whiteSpace: 'nowrap', flexShrink: 0,
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    transition: 'opacity 0.3s, transform 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  Start a project
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="2" y1="10" x2="10" y2="2" /><polyline points="4,2 10,2 10,8" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style>{`
        @media (max-width: 640px) {
          .service-btn { grid-template-columns: 48px 1fr auto !important; }
          .service-expanded { grid-template-columns: 1fr !important; padding-left: clamp(2.5rem, 6vw, 5rem) !important; }
        }
      `}</style>
    </Reveal>
  )
}

/* ═══════════════════════════════════════
   PROCESS
═══════════════════════════════════════ */
function ProcessSection() {
  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3.5rem)',
      background: 'var(--off-black)',
      borderTop: '1px solid var(--gray-border)',
      borderBottom: '1px solid var(--gray-border)',
    }}>
      <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 5rem)' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
            <div style={{ width: 28, height: 1, background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'var(--gold)',
            }}>How It Works</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            letterSpacing: '0.03em',
          }}>Our Process</h2>
        </Reveal>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 2,
        position: 'relative',
      }} className="process-grid">
        {process.map((step, i) => (
          <ProcessStep key={step.num} step={step} index={i} total={process.length} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) { .process-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .process-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function ProcessStep({ step, index, total }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Reveal delay={index * 0.1}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          background: hovered ? 'var(--gray)' : '#141414',
          transition: 'background 0.4s',
          position: 'relative',
          cursor: 'default',
          height: '100%',
          minHeight: 220,
        }}
      >
        {/* Big number */}
        <motion.div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4rem, 7vw, 6rem)',
            lineHeight: 1,
            marginBottom: '1rem',
            transition: 'color 0.4s',
          }}
          animate={{ color: hovered ? 'rgba(200,164,86,0.35)' : 'rgba(200,164,86,0.1)' }}
        >{step.num}</motion.div>

        {/* Gold line */}
        <motion.div
          style={{
            height: '1px',
            background: 'var(--gold)',
            marginBottom: '1rem',
          }}
          animate={{ width: hovered ? '100%' : '30%' }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--gold)', marginBottom: '0.6rem',
        }}>{step.title}</div>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem', lineHeight: 1.75,
          color: 'rgba(245,240,232,0.4)',
        }}>{step.desc}</p>

        {/* Connector arrow */}
        {index < total - 1 && (
          <div style={{
            position: 'absolute', top: 'clamp(1.5rem, 3vw, 2.5rem)',
            right: -12, zIndex: 2,
            width: 24, height: 24,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polyline points="4,3 12,8 4,13" stroke="rgba(200,164,86,0.3)" strokeWidth="1" />
            </svg>
          </div>
        )}
      </motion.div>
    </Reveal>
  )
}

/* ═══════════════════════════════════════
   WHY US
═══════════════════════════════════════ */
const whyUs = [
  { icon: '◈', title: 'Cinema-Grade Equipment', desc: 'We shoot on professional cinema cameras, lenses, and lighting — no compromises.' },
  { icon: '◉', title: 'End-to-End Production', desc: 'Script to screen. One team, full accountability, zero handoff friction.' },
  { icon: '◎', title: 'Fast Turnaround', desc: 'Same-day event cuts. 7-day standard delivery. Rush projects accommodated.' },
  { icon: '◆', title: '150+ Five-Star Reviews', desc: 'Our reputation is built on results. Every client gets our absolute best.' },
]

function WhyUsSection() {
  return (
    <section style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3.5rem)' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: 'clamp(2rem, 6vw, 6rem)',
        alignItems: 'start',
      }} className="why-grid">
        <div>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
              <div style={{ width: 28, height: 1, background: 'var(--gold)' }} />
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
                color: 'var(--gold)',
              }}>Why Choose Us</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '0.03em', lineHeight: 1,
              marginBottom: '1.5rem',
            }}>
              THE APE<br />
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic', fontWeight: 300,
                fontSize: '1em', color: 'var(--gold)',
              }}>Difference</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem', lineHeight: 1.8,
              color: 'rgba(245,240,232,0.45)',
            }}>
              We don't just produce videos. We produce outcomes — more engagement, stronger brands, and stories that stay with people.
            </p>
          </Reveal>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
        }} className="why-cards">
          {whyUs.map((item, i) => (
            <WhyCard key={item.title} item={item} delay={i * 0.08} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .why-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .why-cards { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function WhyCard({ item, delay }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Reveal delay={delay}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          border: '1px solid',
          borderColor: hovered ? 'rgba(200,164,86,0.3)' : 'var(--gray-border)',
          transition: 'border-color 0.4s, background 0.4s',
          background: hovered ? 'rgba(200,164,86,0.04)' : 'transparent',
          cursor: 'default',
        }}
      >
        <div style={{
          fontSize: '1.5rem',
          color: 'var(--gold)', marginBottom: '1rem',
          opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s',
        }}>{item.icon}</div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.78rem', letterSpacing: '0.12em',
          fontWeight: 500, marginBottom: '0.6rem',
          color: hovered ? 'var(--white)' : 'rgba(245,240,232,0.7)',
          transition: 'color 0.3s',
          textTransform: 'uppercase',
        }}>{item.title}</div>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.83rem', lineHeight: 1.7,
          color: 'rgba(245,240,232,0.4)',
        }}>{item.desc}</p>
      </motion.div>
    </Reveal>
  )
}

/* ═══════════════════════════════════════
   CTA
═══════════════════════════════════════ */
function ServicesCta() {
  return (
    <section style={{
      padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 4vw, 3.5rem)',
      borderTop: '1px solid var(--gray-border)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '50%', right: '-5%',
        transform: 'translateY(-50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(8rem, 18vw, 16rem)',
        color: 'rgba(245,240,232,0.02)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        letterSpacing: '0.02em',
      }}>READY?</div>

      <div style={{ maxWidth: 700, position: 'relative', zIndex: 1 }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 28, height: 1, background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.63rem', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'var(--gold)',
            }}>Start a Project</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 7vw, 7rem)',
            lineHeight: 0.95, letterSpacing: '0.02em',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}>
            EVERY GREAT<br />
            VIDEO STARTS WITH<br />
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic', fontWeight: 300,
              color: 'rgba(245,240,232,0.35)',
            }}>a conversation.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
              Get in Touch
            </Link>
            <Link to="/" data-cursor="HOME"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.4)',
                border: '1px solid rgba(245,240,232,0.12)',
                padding: '1rem 2.5rem',
                transition: 'border-color 0.3s, color 0.3s',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,240,232,0.12)'; e.currentTarget.style.color = 'rgba(245,240,232,0.4)' }}
            >
              ← Back to Home
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Service Icons ─── */
function CorpIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <rect x="3" y="3" width="14" height="14" /><line x1="3" y1="8" x2="17" y2="8" /><line x1="8" y1="8" x2="8" y2="17" />
  </svg>
}
function AdIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <polygon points="10,3 17,17 3,17" />
  </svg>
}
function EventIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="10" cy="10" r="7" /><line x1="10" y1="6" x2="10" y2="10" /><line x1="10" y1="10" x2="13" y2="13" />
  </svg>
}
function MusicIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="7" cy="15" r="2" /><circle cx="14" cy="13" r="2" /><line x1="9" y1="15" x2="9" y2="6" /><line x1="16" y1="13" x2="16" y2="4" /><line x1="9" y1="6" x2="16" y2="4" />
  </svg>
}
function ProductIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <rect x="4" y="4" width="12" height="12" rx="1" /><line x1="4" y1="10" x2="16" y2="10" /><line x1="10" y1="4" x2="10" y2="16" />
  </svg>
}
function EduIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
    <polygon points="10,3 19,8 10,13 1,8" /><line x1="19" y1="8" x2="19" y2="13" /><path d="M5 10.5v4c0 1.5 2.3 3 5 3s5-1.5 5-3v-4" />
  </svg>
}

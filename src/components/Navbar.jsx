import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'About', to: '/about' },
  ]

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: scrolled ? '0.9rem 2.5rem' : '1.6rem 2.5rem',
          transition: 'padding 0.5s var(--ease-smooth), background 0.5s, border-bottom 0.5s',
          background: scrolled ? 'rgba(6,6,6,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,164,86,0.1)' : '1px solid transparent',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', zIndex: 2 }}>
          <LogoMark />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)',
            letterSpacing: '0.1em',
            lineHeight: 1,
          }}>
            APE<span style={{ color: 'var(--gold)' }}>.</span>MEDIA
          </span>
        </Link>

        {/* Desktop links */}
        <ul style={{
          display: 'flex', gap: '2.5rem', listStyle: 'none',
          alignItems: 'center',
        }} className="desktop-nav">
          {links.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} active={location.pathname === l.to}>{l.label}</NavLink>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/contact" className="desktop-nav" data-cursor="TALK"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              border: '1px solid var(--gold)', color: 'var(--gold)',
              padding: '0.6rem 1.5rem',
              transition: 'background 0.3s, color 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--black)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gold)' }}
          >
            Get a Quote
          </Link>

          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            style={{
              background: 'none', border: 'none',
              cursor: 'pointer', padding: '4px',
              zIndex: 2, display: 'flex', flexDirection: 'column', gap: '5px',
            }}
          >
            {[0, 1, 2].map(i => (
              <motion.span key={i}
                style={{
                  display: 'block', width: 26, height: 1.5,
                  background: 'var(--white)', transformOrigin: 'center',
                }}
                animate={menuOpen
                  ? i === 0 ? { rotate: 45, y: 6.5 }
                  : i === 1 ? { opacity: 0, scaleX: 0 }
                  : { rotate: -45, y: -6.5 }
                  : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile / fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 400,
              background: 'rgba(6,6,6,0.97)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 'clamp(1.5rem, 4vh, 2.5rem)',
            }}
          >
            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{
                position: 'absolute', top: '50%',
                left: '5%', right: '5%',
                height: '1px',
                background: 'linear-gradient(to right, transparent, rgba(200,164,86,0.15), transparent)',
                transformOrigin: 'left',
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />

            {links.map((l, i) => (
              <motion.div key={l.to}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3rem, 12vw, 5rem)',
                    letterSpacing: '0.04em',
                    color: location.pathname === l.to ? 'var(--gold)' : 'var(--white)',
                    display: 'block',
                    transition: 'color 0.3s, letter-spacing 0.3s',
                    lineHeight: 1,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.letterSpacing = '0.08em' }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = location.pathname === l.to ? 'var(--gold)' : 'var(--white)'
                    e.currentTarget.style.letterSpacing = '0.04em'
                  }}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                position: 'absolute', bottom: '2.5rem',
                display: 'flex', gap: '2rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.3)',
              }}
            >
              <span>hello@apemedia.in</span>
              <span>·</span>
              <span>Chandigarh, India</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  )
}

function NavLink({ to, active, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase',
        color: active ? 'var(--gold)' : hovered ? 'var(--white)' : 'rgba(245,240,232,0.55)',
        position: 'relative',
        paddingBottom: '4px',
        transition: 'color 0.3s',
      }}
    >
      {children}
      <motion.span
        style={{
          position: 'absolute', bottom: 0, left: 0,
          height: '1px', background: 'var(--gold)',
        }}
        animate={{ width: active || hovered ? '100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </Link>
  )
}

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="1" y="1" width="26" height="26" stroke="var(--gold)" strokeWidth="1" />
      <rect x="5" y="5" width="18" height="18" stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.4" />
      <line x1="1" y1="14" x2="27" y2="14" stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.4" />
      <circle cx="14" cy="14" r="3" fill="var(--gold)" />
    </svg>
  )
}

import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer style={{
      padding: '2.5rem clamp(1.5rem, 4vw, 3.5rem)',
      borderTop: '1px solid var(--gray-border)',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
    }}>
      <Reveal>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            letterSpacing: '0.1em',
          }}>
            APE<span style={{ color: 'var(--gold)' }}>.</span>MEDIA
          </div>

          <nav style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
            {[['Home', '/'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Contact', '/contact']].map(([label, to]) => (
              <Link key={to} to={to} style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.35)',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.35)'}
              >{label}</Link>
            ))}
          </nav>

          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.65rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(245,240,232,0.2)',
          }}>
            © 2025 Ape Media
          </div>
        </div>
      </Reveal>

      {/* Bottom gold line */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(200,164,86,0.3), transparent)',
      }} />
    </footer>
  )
}

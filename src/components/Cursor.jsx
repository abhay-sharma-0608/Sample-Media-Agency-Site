import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [text, setText] = useState('')
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { damping: 28, stiffness: 300 })
  const springY = useSpring(cursorY, { damping: 28, stiffness: 300 })
  const ringX = useSpring(cursorX, { damping: 18, stiffness: 120 })
  const ringY = useSpring(cursorY, { damping: 18, stiffness: 120 })

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return
    document.body.classList.add('has-custom-cursor')
    setVisible(true)

    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const onEnter = (e) => {
      const el = e.target.closest('[data-cursor]')
      if (el) {
        setHovered(true)
        setText(el.dataset.cursor || '')
      }
    }
    const onLeave = () => { setHovered(false); setText('') }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  if (!visible) return null

  return (
    <>
      {/* dot */}
      <motion.div
        style={{
          position: 'fixed',
          left: springX,
          top: springY,
          width: hovered ? 6 : 8,
          height: hovered ? 6 : 8,
          background: hovered ? '#b83030' : '#c8a456',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'width 0.3s, height 0.3s, background 0.3s',
        }}
      />
      {/* ring */}
      <motion.div
        style={{
          position: 'fixed',
          left: ringX,
          top: ringY,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9998,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        animate={{
          width: hovered ? 64 : 36,
          height: hovered ? 64 : 36,
          opacity: 1,
          borderColor: hovered ? 'rgba(184,48,48,0.5)' : 'rgba(200,164,86,0.4)',
        }}
        initial={{ width: 36, height: 36, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none"
          style={{ position: 'absolute', inset: 0 }}>
          <circle cx="32" cy="32" r="31"
            stroke={hovered ? 'rgba(184,48,48,0.5)' : 'rgba(200,164,86,0.4)'}
            strokeWidth="1" />
        </svg>
        {text && (
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.55rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#c8a456',
            whiteSpace: 'nowrap',
          }}>{text}</span>
        )}
      </motion.div>
    </>
  )
}

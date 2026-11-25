import { useEffect, useLayoutEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'

const sections = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['contact', 'Contact'],
]


export function Header() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState('home')

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (sections.some(([sectionId]) => sectionId === id)) {
      document.getElementById(id).scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const lastVisible = sections.findLast(([id]) =>
          document.getElementById(id).getBoundingClientRect().top <= 140)
        const atBottom = window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
        setActive(atBottom ? 'contact' : lastVisible?.[0] ?? 'home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="header">
      <div className="wrap nav-row">
        <a className="wordmark" href="#home" aria-label="Akhil, home">A<span>.</span></a>
        <nav aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
              {label}
              {active === id && <m.span className="nav-indicator" layoutId={reduced ? undefined : "nav-indicator"} />}
            </a>
          ))}
        </nav>
        <a className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  )
}

export function CursorGlow() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement
    const move = ({ clientX, clientY, pointerType }) => {
      if (pointerType !== 'mouse') return
      root.style.setProperty('--cursor-x', clientX + 'px')
      root.style.setProperty('--cursor-y', clientY + 'px')
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])
  return reduced ? null : <div className="cursor-glow" aria-hidden="true" />
}

import { m, useReducedMotion } from 'framer-motion'
import { ease } from './motion'
import { Portrait } from './Portrait'
import { HeroRole } from './HeroRole'

export function Hero() {
  const reduced = useReducedMotion()
  return (
    <section id="home" className="hero">
      <div className="wrap hero-layout">
        <div>
          <m.p className="availability" initial={reduced ? false : { opacity: 0.8 }}
            animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
            <span /> Open to SDE internships
          </m.p>
          <div className="hero-reveal">
            <m.h1 initial={reduced ? false : { opacity: 0.85, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}>Hi, I’m Akhil<span>.</span></m.h1>
          </div>
          <m.div initial={reduced ? false : { opacity: 0.85, y: 12 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: reduced ? 0 : 0.22, ease }}>
            <HeroRole />
            <p className="intro">I’m building practical web apps as I work toward my BCA, with graduation in 2027.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View Projects <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href="#contact">Contact <span aria-hidden="true">↗</span></a>
            </div>
          </m.div>
        </div>
        <Portrait hero />
      </div>
    </section>
  )
}

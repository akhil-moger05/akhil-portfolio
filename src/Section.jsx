import { m, useReducedMotion } from 'framer-motion'
import { ease } from './motion'

export function Section({ id, label, title, children }) {
  const reduced = useReducedMotion()
  return (
    <section id={id} className="section wrap" aria-labelledby={id + '-title'}>
      <m.div initial={false}
        whileInView={reduced ? undefined : { opacity: [0.85, 1], y: [14, 0] }} viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduced ? 0 : 0.55, ease }}>
        <p className="eyebrow">{label}</p>
        <h2 id={id + '-title'}>{title}</h2>
        {children}
      </m.div>
    </section>
  )
}

import { useEffect, useState, useSyncExternalStore } from 'react'

const roles = ['BCA Student', 'Aspiring SDE', 'SDE Intern Seeker']
const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(onChange) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches
}

function TypingRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [length, setLength] = useState(roles[0].length)
  const [deleting, setDeleting] = useState(false)
  const role = roles[roleIndex]

  useEffect(() => {
    const complete = !deleting && length === role.length
    const empty = deleting && length === 0
    const delay = complete ? 1600 : empty ? 180 : deleting ? 40 : 75
    const timer = window.setTimeout(() => {
      if (complete) {
        setDeleting(true)
      } else if (empty) {
        setRoleIndex((index) => (index + 1) % roles.length)
        setDeleting(false)
      } else {
        setLength((count) => count + (deleting ? -1 : 1))
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [deleting, length, role])

  return <span className="typed-role" aria-hidden="true">{role.slice(0, length)}</span>
}

export function HeroRole() {
  const reduced = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => true)

  return (
    <p className="role">
      <span className={reduced ? undefined : 'visually-hidden'}>{roles[0]}</span>
      {!reduced && <TypingRole />}
    </p>
  )
}

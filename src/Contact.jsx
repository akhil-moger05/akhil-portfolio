import { useState } from 'react'
import { profile } from './content'
import { Link } from './Link'

export function Contact() {
  const [status, setStatus] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  function sendMessage(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const message = data.get('message').trim()

    form.elements.namedItem('name').setCustomValidity(name ? '' : 'Enter your name.')
    form.elements.namedItem('message').setCustomValidity(message ? '' : 'Enter a message.')
    if (!form.reportValidity()) return

    const subject = encodeURIComponent('Portfolio inquiry from ' + name)
    const body = encodeURIComponent(message + '\n\nReply to: ' + email)
    setStatus('Your draft is ready. Send it from your email app.')
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
  }

  function clearFieldError(event) {
    event.target.setCustomValidity('')
    setStatus('')
  }

  return (
    <div className="contact-layout">
      <div>
        <p className="section-copy">I’m looking for SDE internships. If you have an opportunity or want to ask about a project, I’d love to hear from you.</p>
        <div className="socials">
          <Link href={profile.github}>GitHub</Link>
          <Link href={profile.linkedin}>LinkedIn</Link>
          <Link href={profile.email && 'mailto:' + profile.email}>Email</Link>
        </div>
        {profile.email && (
          <div className="copy-email">
            <button type="button" className="button secondary" onClick={copyEmail}>
              {copyStatus === 'copied' ? 'Copied!' : 'Copy email'}
            </button>
            <p className="form-note" role="status">
              {copyStatus === 'copied' && <span className="visually-hidden">Email copied to clipboard.</span>}
              {copyStatus === 'failed' && <>Copy this address manually: {profile.email}</>}
            </p>
          </div>
        )}
      </div>
      <form onSubmit={sendMessage} onInput={clearFieldError} className="contact-form">
        <div className="form-row">
          <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
          <label>Email<input name="email" required type="email" autoComplete="email" placeholder="Your email address" /></label>
        </div>
        <label>Message<textarea name="message" required rows="4" placeholder="Tell me what you have in mind" /></label>
        <button className="button primary" disabled={!profile.email}>Open email draft <span aria-hidden="true">↗</span></button>
        <p className="form-note" role="status">{profile.email ? status : 'Contact form available once an email address is added.'}</p>
      </form>
    </div>
  )
}

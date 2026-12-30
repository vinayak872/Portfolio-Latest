import { useState } from 'react'
import { profile } from '../content'
import { Arrow, Github, Spark } from './Icons'
import './contact.css'

const endpoint = 'https://formsubmit.co/ajax/' + profile.email
// FormSubmit can take close to a minute to acknowledge an accepted message.
const confirmationTimeout = 120_000

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const pending = status === 'sending' || status === 'waiting'

  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const message = data.get('message').trim()
    if (!message) {
      form.elements.message.setCustomValidity('Please enter a message.')
      form.elements.message.reportValidity()
      return
    }
    if (data.get('_honey')) return

    setStatus('sending')
    const controller = new AbortController()
    const progress = setTimeout(() => setStatus('waiting'), 8000)
    const timeout = setTimeout(() => controller.abort(), confirmationTimeout)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name').trim(),
          email: data.get('email').trim(),
          message,
          _subject: 'New message from your portfolio',
          _honey: '',
        }),
        signal: controller.signal,
      })
      if (!response.ok) {
        setStatus(
          response.status >= 400 && response.status < 500 && response.status !== 408
            ? 'error'
            : 'unknown',
        )
        return
      }
      const result = await response.json()
      if (/activat|confirm your email/i.test(result.message || '')) {
        setStatus('activation')
      } else if (result.success === true || result.success === 'true') {
        form.reset()
        setStatus('sent')
      } else if (result.success === false || result.success === 'false') {
        setStatus('error')
      } else {
        setStatus('unknown')
      }
    } catch {
      // Losing the acknowledgement doesn't mean the provider failed to send the mail.
      setStatus('unknown')
    } finally {
      clearTimeout(progress)
      clearTimeout(timeout)
    }
  }

  return (
    <div className="copy contact-copy">
      <p className="label">
        <Spark /> Contact
      </p>
      <h2>
        Let’s build <span>together.</span>
      </h2>
      <p className="contact-intro">
        I’m open to internships and collaborations in DevOps, cloud infrastructure and full-stack
        development.
      </p>
      <form
        onSubmit={submit}
        aria-label="Send a message"
        onInput={() => {
          if (!pending) setStatus('idle')
        }}
      >
        <div className="sender">
          <label>
            Name (optional)
            <input
              name="name"
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              readOnly={pending}
            />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              readOnly={pending}
            />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            required
            maxLength={4000}
            rows={4}
            placeholder="What would you like to talk about?"
            readOnly={pending}
            onInput={(event) => event.currentTarget.setCustomValidity('')}
          />
        </label>
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
        <div className="send-row">
          <button type="submit" disabled={pending} aria-busy={pending} className="pill solid">
            {pending ? 'Sending…' : status === 'unknown' ? 'Send again' : 'Send message'}{' '}
            <Arrow angle={-45} size={18} />
          </button>
          <p role="status" className={status}>
            {status === 'sending' && 'Sending your message…'}
            {status === 'waiting' && 'Waiting for confirmation. This can take a minute.'}
            {status === 'sent' && 'Thanks! Message submitted.'}
            {status === 'activation' && 'Delivery pending. You can email me directly below.'}
            {status === 'error' && 'Message declined. Retry or email me below.'}
            {status === 'unknown' && 'No confirmation. Sending again may create a duplicate.'}
            {status === 'idle' && 'Delivered via FormSubmit'}
          </p>
        </div>
      </form>
      <div className="contact-links">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <a href={'tel:' + profile.phone}>{profile.phone}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
            <path d="M3 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM1 9h4v13H1zM8 9h4v1.8c.9-1.3 2.2-2.1 4.4-2.1 4 0 5.6 2.5 5.6 6.5V22h-4v-6.5c0-2.1-.7-3.2-2.7-3.2-2.2 0-3.1 1.5-3.1 3.8V22H8z" />
          </svg>
        </a>
        <a href={profile.website} target="_blank" rel="noreferrer" aria-label="vinayak.page">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4.5" ry="10" />
            <path d="M2 12h20" />
          </svg>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github />
        </a>
      </div>
    </div>
  )
}

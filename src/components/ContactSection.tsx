import { useEffect, useRef, useState } from 'react'
import { socialLinks } from '../data/portfolio'
import { LinkArrow } from './LinkArrow'

const PROFESSIONAL_EMAIL = 'jeffozordi@gmail.com'

export function ContactSection() {
  const [conversationOpen, setConversationOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!conversationOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConversationOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [conversationOpen])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFESSIONAL_EMAIL)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
    window.setTimeout(() => setCopyStatus('idle'), 2200)
  }

  return (
    <>
      <section className="section-shell contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="closing-panel">
            <div className="closing-panel-content">
              <div className="closing-panel-intro" data-reveal="up">
                <div className="closing-panel-heading">
                  <h2 id="contact-heading">Let&apos;s build something thoughtful.</h2>
                </div>
                <p>
                  I&apos;m open to software engineering opportunities, product and
                  technology projects, collaborations, and interesting conversations.
                </p>
              </div>

              <div
                className="closing-panel-contact"
                data-reveal="up"
                style={{ transitionDelay: '100ms' }}
              >
                <div className="closing-email">
                  <span>Email</span>
                  <div>
                    <a href={`mailto:${PROFESSIONAL_EMAIL}`}>{PROFESSIONAL_EMAIL}</a>
                    <button type="button" onClick={copyEmail}>
                      {copyStatus === 'copied'
                        ? 'Copied'
                        : copyStatus === 'error'
                          ? 'Copy failed'
                          : 'Copy'}
                    </button>
                  </div>
                </div>
                <p className="closing-location">Based in Lagos, Nigeria · WAT (UTC+1)</p>
                <div className="closing-panel-actions">
                  <button
                    type="button"
                    className="primary-button conversation-trigger"
                    onClick={() => setConversationOpen(true)}
                    aria-haspopup="dialog"
                  >
                    Start a conversation
                  </button>
                </div>
              </div>
            </div>

            <ul
              className="social-links"
              aria-label="Social links"
              data-reveal="up"
              style={{ transitionDelay: '200ms' }}
            >
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link"
                  >
                    {link.label}
                    <LinkArrow />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://wa.me/2349133644912"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link"
                  aria-label="WhatsApp (opens in a new tab)"
                >
                  WhatsApp
                  <LinkArrow />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {conversationOpen && (
        <div
          className="conversation-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setConversationOpen(false)
            }
          }}
        >
          <div
            className="conversation-popout"
            role="dialog"
            aria-modal="true"
            aria-labelledby="conversation-title"
          >
            <div className="conversation-popout-header">
              <div>
                <p className="eyebrow">Start a conversation</p>
                <h2 id="conversation-title">How would you like to reach out?</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="conversation-close"
                onClick={() => setConversationOpen(false)}
                aria-label="Close conversation options"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="conversation-options">
              <a
                href="https://wa.me/2349133644912"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button"
                aria-label="Open WhatsApp chat"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${PROFESSIONAL_EMAIL}`}
                className="secondary-button"
                aria-label="Send an email"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { navItems } from '../data/portfolio'
import { LinkArrow } from './LinkArrow'
import { CvDownload } from './CvDownload'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const isHome = useLocation().pathname === '/'
  const navigate = useNavigate()

  const goToContact = () => {
    setMenuOpen(false)
    if (isHome) {
      window.requestAnimationFrame(() => {
        document.querySelector('#contact')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
      return
    }
    navigate('/#contact')
  }

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={isHome ? 'header-shell home-header' : 'header-shell'}>
      <div className="container header-inner">
        <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          Ozordi Jefferson
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link active arrow-link' : 'nav-link arrow-link'
              }
            >
              {item.label}
              {/* <LinkArrow /> */}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <CvDownload className="desktop-cv-button" />
          <button
            type="button"
            onClick={goToContact}
            className="primary-button desktop-cta arrow-link"
          >
            Contact
            <LinkArrow />
          </button>

          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={menuOpen ? 'mobile-menu open' : 'mobile-menu'}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-menu-panel">
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? 'mobile-nav-link active arrow-link'
                    : 'mobile-nav-link arrow-link'
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <LinkArrow />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-menu-actions">
            <CvDownload />
            <button
              type="button"
              className="primary-button arrow-link"
              onClick={goToContact}
            >
              Let&apos;s connect
              <LinkArrow />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

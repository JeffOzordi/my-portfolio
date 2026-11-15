import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../data/portfolio'
import { LinkArrow } from './LinkArrow'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const isHome = useLocation().pathname === '/'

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
          <a href="#contact" className="primary-button desktop-cta arrow-link">
            Contact
            <LinkArrow />
          </a>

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

          <a
            href="#contact"
            className="primary-button arrow-link"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s connect
            <LinkArrow />
          </a>
        </div>
      </div>
    </header>
  )
}

import { Link } from 'react-router-dom'
import { ContactSection } from './ContactSection'

const currentYear = new Date().getFullYear()

export function PageEnd() {
  return (
    <>
      <ContactSection />
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link to="/">Ozordi Jefferson</Link>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {['Home', 'Projects', 'Community', 'Experience'].map((label, index) => {
              const route = ['/', '/projects', '/community', '/experience'][index]
              return (
                <Link key={label} to={route} className="arrow-link">
                  {label}
                </Link>
              )
            })}
          </nav>
          <p>© {currentYear} Ozordi Jefferson</p>
        </div>
      </footer>
    </>
  )
}

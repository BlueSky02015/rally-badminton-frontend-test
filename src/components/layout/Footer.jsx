import { ShuttleIcon } from '../icons/Icons'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <ShuttleIcon />
          <span>Rally</span>
        </div>
        <p className="footer-copy">
          A community platform for local badminton players — matchmaking, events, and members in one place.
        </p>
        <nav className="footer-links" aria-label="Footer">
          <a href="#about">About</a>
          <a href="#join">Join our WhatsApp group</a>
          <a href="/membership">Membership</a>
        </nav>
        <p className="footer-meta">© {new Date().getFullYear()} Rally Badminton Community.</p>
      </div>
    </footer>
  )
}

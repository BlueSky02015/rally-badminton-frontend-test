import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { MenuIcon, CloseIcon, ShuttleIcon } from '../icons/Icons'
import Button from '../ui/Button'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/players', label: 'Find Players' },
  { to: '/events', label: 'Events' },
  { to: '/members', label: 'Members' },
  { to: '/membership', label: 'Membership' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Close the mobile menu on route change / escape key for a predictable experience
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-brand" aria-label="Rally home">
          <ShuttleIcon />
          <span>Rally</span>
        </NavLink>

        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => 'navbar-link' + (isActive ? ' is-active' : '')}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-cta">
          <Button as="a" href="#join" size="sm">Join now</Button>
        </div>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`navbar-mobile ${open ? 'is-open' : ''}`}
        aria-label="Mobile"
        hidden={!open}
      >
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className="navbar-mobile-link"
            onClick={() => setOpen(false)}
            end={link.to === '/'}
          >
            {link.label}
          </NavLink>
        ))}
        <Button as="a" href="#join" onClick={() => setOpen(false)}>Join now</Button>
      </nav>
    </header>
  )
}

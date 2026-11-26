import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import MobileNavbar from './MobileNavbar'

const links = [
  ['/', 'HOME'],
  ['/menu', 'MENU'],
  ['/about', 'ABOUT'],
  ['/contact', 'CONTACT'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    const lenis = window.__kaymakLenis
    if (open) lenis?.stop()
    else lenis?.start()
    return () => {
      document.body.classList.remove('nav-open')
      lenis?.start()
    }
  }, [open])

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="brand navbar-brand" aria-label="Kaymak Cafe home" onClick={() => setOpen(false)}>
            KAYMAK<span>.</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/booking" className="nav-reserve" onClick={() => setOpen(false)}>
              RESERVE <FiArrowUpRight />
            </NavLink>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <MobileNavbar open={open} onClose={() => setOpen(false)} />
    </>
  )
}

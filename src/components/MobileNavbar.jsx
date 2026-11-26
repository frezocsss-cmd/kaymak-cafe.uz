import { NavLink } from 'react-router-dom'
import { FiArrowUpRight, FiX } from 'react-icons/fi'

const links = [
  ['/', 'HOME', '01'],
  ['/menu', 'MENU', '02'],
  ['/about', 'ABOUT US', '03'],
  ['/contact', 'CONTACT', '04'],
  ['/booking', 'RESERVE', '05'],
]

export default function MobileNavbar({ open, onClose }) {
  return (
    <div className={`mobile-nav ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation" aria-hidden={!open}>
      <div className="mobile-nav-top">
        <span className="brand">KAYMAK<span>.</span></span>
        <button type="button" className="mobile-nav-close" onClick={onClose} aria-label="Close navigation">
          <FiX />
        </button>
      </div>

      <nav className="mobile-nav-links">
        {links.map(([to, label, index], i) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            style={{ transitionDelay: open ? `${90 + i * 55}ms` : '0ms' }}
          >
            <span className="mobile-nav-index">{index}</span>
            <span>{label}</span>
            <FiArrowUpRight />
          </NavLink>
        ))}
      </nav>

      <div className="mobile-nav-bottom">
        <a href="tel:+998919470183">+998 91 947 01 83</a>
        <span>TASHKENT, UZBEKISTAN</span>
      </div>
    </div>
  )
}

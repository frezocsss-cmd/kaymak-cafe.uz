import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-track">
          <span>GOOD FOOD <i>·</i> GOOD MOOD <i>·</i> KAYMAK CAFE <i>·</i> GOOD FOOD <i>·</i> GOOD MOOD <i>·</i> KAYMAK CAFE <i>·</i> </span>
          <span>GOOD FOOD <i>·</i> GOOD MOOD <i>·</i> KAYMAK CAFE <i>·</i> GOOD FOOD <i>·</i> GOOD MOOD <i>·</i> KAYMAK CAFE <i>·</i> </span>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-lead">
          <Link to="/" className="brand footer-brand">KAYMAK<span>.</span></Link>
          <p>Har bir lahzaga o‘ziga xos ta’m.<br />Taste beyond expectations.</p>
          <span className="eyebrow">TASHKENT, UZBEKISTAN — EST. 2024</span>
        </div>

        <div className="footer-col">
          <span className="eyebrow">EXPLORE</span>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/booking">Reserve</Link>
        </div>

        <div className="footer-col">
          <span className="eyebrow">GET IN TOUCH</span>
          <a href="tel:+998919470183"><FiPhone /> +998 91 947 01 83</a>
          <span><FiMapPin /> Toshkent viloyati, O‘zbekiston</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FiInstagram /> Instagram <FiArrowUpRight /></a>
        </div>

        <Link to="/booking" className="footer-cta">
          <span>BOOK A TABLE</span>
          <FiArrowUpRight />
        </Link>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Kaymak Cafe. Barcha huquqlar himoyalangan.</span>
        <span>MADE FOR FOOD LOVERS.</span>
      </div>
    </footer>
  )
}

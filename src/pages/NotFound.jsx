import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-glow" />
      <span className="eyebrow"><i /> 404 · PAGE NOT FOUND</span>
      <h1>NOTHING ON<br /><em>THIS PLATE.</em></h1>
      <p>The page you’re looking for isn’t here. Let’s get you back to something good.</p>
      <Link to="/" className="arrow-link solid not-found-link">
        <span className="arrow-link-label"><FiArrowLeft /> BACK TO HOME</span>
        <span className="arrow-link-icon">↗</span>
      </Link>
      <span className="not-found-code">404</span>
    </section>
  )
}

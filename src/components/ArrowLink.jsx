import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

export default function ArrowLink({ to, href, children, variant = 'solid', className = '', ...rest }) {
  const classes = `arrow-link ${variant} ${className}`.trim()
  const content = (
    <>
      <span className="arrow-link-label">{children}</span>
      <span className="arrow-link-icon"><FiArrowUpRight /></span>
    </>
  )

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  if (href) return <a href={href} className={classes} target="_blank" rel="noreferrer" {...rest}>{content}</a>
  return <button type="button" className={classes} {...rest}>{content}</button>
}

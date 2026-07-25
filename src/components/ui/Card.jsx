import './Card.css'

/**
 * Generic content card with optional court-line corner marks.
 * Renders as a <section> or <article> via `as` prop; provide an accessible
 * label with `ariaLabel` when the card represents a distinct region.
 */
export default function Card({ children, framed = true, as = 'div', className = '', ...rest }) {
  const Tag = as
  const classes = ['card', framed ? 'card-framed' : '', className].filter(Boolean).join(' ')
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}

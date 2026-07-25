import './Button.css'

/**
 * Reusable button component.
 * variant: 'primary' | 'secondary' | 'outline' | 'ghost'
 * size: 'md' | 'sm'
 * Renders a <button> by default; pass `as="a"` + `href` to render a link styled as a button.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = ['btn', `btn-${variant}`, size === 'sm' ? 'btn-sm' : '', className]
    .filter(Boolean)
    .join(' ')

  if (as === 'a') {
    return (
      <a className={classes} aria-disabled={disabled || undefined} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} disabled={disabled} {...rest}>
      {children}
    </button>
  )
}

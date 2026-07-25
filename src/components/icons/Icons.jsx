/**
 * Line-icon set matching the Rally design system (1.6px stroke, 24px grid).
 * Each icon accepts standard svg props and is decorative by default
 * (aria-hidden) — pass a `title` to make an icon meaningful to screen readers.
 */
const base = {
  viewBox: '0 0 24 24',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
}

function IconWrap({ title, children, ...rest }) {
  return (
    <svg {...base} {...rest} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {children}
    </svg>
  )
}

export function RacketIcon(props) {
  return (
    <IconWrap {...props}>
      <circle cx="8" cy="8" r="5" />
      <path d="M11.5 11.5 L20 20" />
      <path d="M17 17 l4 4" />
    </IconWrap>
  )
}

export function ShuttleIcon(props) {
  return (
    <IconWrap {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M9 10 L5 20 L19 20 L15 10" />
      <path d="M7 14 L17 14" />
    </IconWrap>
  )
}

export function CalendarIcon(props) {
  return (
    <IconWrap {...props}>
      <rect x="3" y="5" width="18" height="15" rx="1.5" />
      <path d="M3 10 L21 10" />
      <path d="M8 3 L8 7" />
      <path d="M16 3 L16 7" />
    </IconWrap>
  )
}

export function MemberIcon(props) {
  return (
    <IconWrap {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20 c0 -4 3 -6 7 -6 s7 2 7 6" />
    </IconWrap>
  )
}

export function CourtIcon(props) {
  return (
    <IconWrap {...props}>
      <rect x="4" y="6" width="16" height="13" rx="1.5" />
      <path d="M4 10 L20 10" />
      <path d="M8 13 L8 16" />
    </IconWrap>
  )
}

export function RatingIcon(props) {
  return (
    <IconWrap {...props}>
      <path d="M12 3 L14.5 9 L21 9.7 L16.3 14 L17.6 20.5 L12 17.2 L6.4 20.5 L7.7 14 L3 9.7 L9.5 9 Z" />
    </IconWrap>
  )
}

export function MenuIcon(props) {
  return (
    <IconWrap {...props}>
      <path d="M4 7 L20 7" />
      <path d="M4 12 L20 12" />
      <path d="M4 17 L20 17" />
    </IconWrap>
  )
}

export function CloseIcon(props) {
  return (
    <IconWrap {...props}>
      <path d="M6 6 L18 18" />
      <path d="M18 6 L6 18" />
    </IconWrap>
  )
}

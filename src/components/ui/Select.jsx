import './Input.css'

export default function Select({ id, children, ...rest }) {
  return (
    <select id={id} className="input" {...rest}>
      {children}
    </select>
  )
}

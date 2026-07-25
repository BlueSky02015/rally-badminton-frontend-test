import './Input.css'

export default function Input({ id, type = 'text', invalid = false, ...rest }) {
  return (
    <input
      id={id}
      type={type}
      className="input"
      aria-invalid={invalid || undefined}
      {...rest}
    />
  )
}

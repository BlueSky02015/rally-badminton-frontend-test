import './Choice.css'

export default function Checkbox({ id, label, ...rest }) {
  return (
    <div className="choice-row">
      <input type="checkbox" id={id} {...rest} />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}

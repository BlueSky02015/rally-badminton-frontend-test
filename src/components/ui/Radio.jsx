import './Choice.css'

export default function Radio({ id, name, label, ...rest }) {
  return (
    <div className="choice-row">
      <input type="radio" id={id} name={name} {...rest} />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}

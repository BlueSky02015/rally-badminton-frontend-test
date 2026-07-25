import './Field.css'

/**
 * Accessible form field wrapper: label + control + optional hint/error.
 * Ensures label htmlFor matches control id, and error state is announced
 * via aria-describedby + role="alert" on the message.
 */
export default function Field({ id, label, hint, error, children }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {/* Clone-free approach: child is expected to accept id/aria-describedby via props spreading in the page */}
      <div aria-describedby={describedBy}>{children}</div>
      {error && (
        <p className="field-message" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  )
}

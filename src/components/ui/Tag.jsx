import './Tag.css'

/** Small status/label pill. tone: 'default' | 'warn' | 'success' */
export default function Tag({ children, tone = 'default' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}

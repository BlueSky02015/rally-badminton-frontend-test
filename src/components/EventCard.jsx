import Card from './ui/Card'
import Tag from './ui/Tag'
import './EventCard.css'

/** Displays a single event/session as a self-contained article. */
export default function EventCard({ event }) {
  return (
    <Card as="article" className="event-card" aria-labelledby={`${event.id}-title`}>
      <Tag tone={event.tone}>{event.status}</Tag>
      <h3 id={`${event.id}-title`} className="event-card-title">{event.title}</h3>
      <p className="event-card-location">{event.location}</p>
      <p className="event-card-desc">{event.description}</p>
      <div className="event-card-meta">
        <span>{event.date} · {event.time}</span>
        <span>{event.attendees} going</span>
      </div>
    </Card>
  )
}

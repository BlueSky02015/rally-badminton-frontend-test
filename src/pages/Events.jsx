import EventCard from '../components/EventCard'
import { events } from '../data/mockData'
import './PageHeader.css'
import './Events.css'

export default function Events() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow">Events & tournaments</div>
          <h1>Every session, one calendar.</h1>
          <p>Browse ladders, socials, and tournaments. RSVP to hold your spot.</p>
        </div>
      </header>

      <section className="events-section">
        <div className="container">
          <div className="event-grid" role="list">
            {events.map((event) => (
              <div role="listitem" key={event.id}>
                <EventCard event={event} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

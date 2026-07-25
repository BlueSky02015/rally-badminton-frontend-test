import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import EventCard from '../components/EventCard'
import { ShuttleIcon, MemberIcon, CalendarIcon, RatingIcon } from '../components/icons/Icons'
import { events } from '../data/mockData'
import './Home.css'

const FEATURES = [
  { Icon: ShuttleIcon, title: 'Find a match', desc: 'Filter players by skill level and availability, then arrange a game in minutes.' },
  { Icon: CalendarIcon, title: 'Book sessions', desc: 'See every upcoming session and tournament in one calendar, RSVP with one tap.' },
  { Icon: MemberIcon, title: 'Meet the community', desc: 'Browse member profiles to see who plays where, and how often.' },
  { Icon: RatingIcon, title: 'Track your level', desc: 'Keep a simple skill rating so matches stay fair and fun for everyone.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">Local badminton community</div>
          <h1 className="hero-title">
            Find your <span>match</span>,<br />on and off the court.
          </h1>
          <p className="hero-lede">
            Rally connects local players for games, events, and tournaments — no more scrolling
            group chats to find a partner for Saturday.
          </p>
          <div className="hero-actions">
            <Button as="a" href="#join">Join the community</Button>
            <Button as="a" href="/events" variant="outline">See upcoming events</Button>
          </div>
          <div className="hero-net" aria-hidden="true"></div>
        </div>
      </section>

      <section className="feature-section" aria-labelledby="features-heading">
        <div className="container">
          <h2 id="features-heading" className="section-title">What you can do</h2>
          <div className="feature-grid">
            {FEATURES.map(({ Icon, title, desc }) => (
              <div className="feature-card" key={title}>
                <Icon title={title} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="upcoming-section" aria-labelledby="upcoming-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="upcoming-heading" className="section-title" style={{ marginBottom: 0 }}>
              Upcoming sessions
            </h2>
            <Button as="a" href="/events" variant="ghost">View all events →</Button>
          </div>
          <div className="event-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="join-section" id="join" aria-labelledby="join-heading">
        <div className="container">
          <h2 id="join-heading">Ready to play?</h2>
          <p>Join the WhatsApp group to get session reminders and connect with other members directly.</p>
          <Button as="a" href="https://wa.me/" target="_blank" rel="noopener noreferrer">
            Join our WhatsApp group
          </Button>
        </div>
      </section>
    </>
  )
}

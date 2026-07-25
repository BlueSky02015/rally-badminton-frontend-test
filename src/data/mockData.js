// Placeholder data standing in for an API/Supabase response.
// Shape matches what the UI expects so swapping in real data later is a drop-in change.

export const events = [
  {
    id: 'evt-1',
    title: 'Saturday Doubles Ladder',
    status: 'Open · 6 spots',
    tone: 'success',
    location: 'Court 2 & 3, Riverside Sports Hall',
    description: 'Mixed skill levels welcome. Rotating doubles format, new pairings every round.',
    date: 'Sat, Aug 2',
    time: '7:00 PM',
    attendees: 9,
  },
  {
    id: 'evt-2',
    title: 'Club Championship',
    status: 'Featured',
    tone: 'warn',
    location: 'Riverside Sports Hall — all courts',
    description: 'Annual singles & doubles tournament. Registration closes Friday.',
    date: 'Aug 16–17',
    time: 'All day',
    attendees: 32,
  },
  {
    id: 'evt-3',
    title: 'Beginner-Friendly Social',
    status: 'Open · 12 spots',
    tone: 'success',
    location: 'Court 1, Riverside Sports Hall',
    description: 'Casual games and coaching tips for anyone new to the sport.',
    date: 'Wed, Aug 6',
    time: '6:30 PM',
    attendees: 4,
  },
]

export const players = [
  {
    id: 'p-1',
    name: 'Priya N.',
    level: 'Intermediate',
    rating: '4.2',
    availability: 'Evenings & weekends',
    location: 'Near Riverside',
  },
  {
    id: 'p-2',
    name: 'Jonas L.',
    level: 'Advanced',
    rating: '4.8',
    availability: 'Weekend mornings',
    location: 'Riverside / Eastside',
  },
  {
    id: 'p-3',
    name: 'Mei K.',
    level: 'Beginner',
    rating: '3.1',
    availability: 'Weekday evenings',
    location: 'Eastside',
  },
  {
    id: 'p-4',
    name: 'Diego R.',
    level: 'Intermediate',
    rating: '4.0',
    availability: 'Flexible',
    location: 'Near Riverside',
  },
]

export const members = [
  { id: 'm-1', name: 'Priya N.', level: 'Intermediate', joined: 'Jan 2026' },
  { id: 'm-2', name: 'Jonas L.', level: 'Advanced', joined: 'Nov 2025' },
  { id: 'm-3', name: 'Mei K.', level: 'Beginner', joined: 'Jun 2026' },
  { id: 'm-4', name: 'Diego R.', level: 'Intermediate', joined: 'Mar 2026' },
  { id: 'm-5', name: 'Ana T.', level: 'Advanced', joined: 'Feb 2026' },
  { id: 'm-6', name: 'Sam O.', level: 'Beginner', joined: 'Jul 2026' },
]

export const plans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$12',
    cadence: '/ month',
    features: ['Access to all sessions', 'Event registration', 'Member directory'],
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '$110',
    cadence: '/ year',
    features: ['Everything in Monthly', '2 months free', 'Priority tournament entry'],
    highlighted: true,
  },
]

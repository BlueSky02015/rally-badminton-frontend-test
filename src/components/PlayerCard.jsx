import Card from './ui/Card'
import Tag from './ui/Tag'
import './PlayerCard.css'

/** Displays a single community member looking for games. */
export default function PlayerCard({ player }) {
  return (
    <Card as="article" className="player-card" aria-labelledby={`${player.id}-name`}>
      <Tag>{player.level}</Tag>
      <h3 id={`${player.id}-name`} className="player-card-name">{player.name}</h3>
      <p className="player-card-desc">
        Looking for games — {player.availability.toLowerCase()}, {player.location.toLowerCase()}.
      </p>
      <div className="player-card-meta">
        <span>{player.location}</span>
        <span>{player.rating} rating</span>
      </div>
    </Card>
  )
}

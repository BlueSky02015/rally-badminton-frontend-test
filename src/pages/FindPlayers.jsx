import { useMemo, useState } from 'react'
import Select from '../components/ui/Select'
import PlayerCard from '../components/PlayerCard'
import { players } from '../data/mockData'
import './PageHeader.css'
import './FindPlayers.css'

export default function FindPlayers() {
  const [level, setLevel] = useState('all')

  const filtered = useMemo(() => {
    if (level === 'all') return players
    return players.filter((p) => p.level.toLowerCase() === level)
  }, [level])

  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow">Find players</div>
          <h1>Never short a partner again.</h1>
          <p>Filter by skill level to find someone at your pace, then reach out to arrange a game.</p>
        </div>
      </header>

      <section className="players-section">
        <div className="container">
          <form className="filter-bar" role="search" aria-label="Filter players" onSubmit={(e) => e.preventDefault()}>
            <div className="filter-field">
              <label htmlFor="level-filter">Skill level</label>
              <Select id="level-filter" value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="all">All levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </Select>
            </div>
          </form>

          <p className="results-count" aria-live="polite">
            {filtered.length} player{filtered.length !== 1 ? 's' : ''} found
          </p>

          <div className="player-grid" role="list">
            {filtered.map((player) => (
              <div role="listitem" key={player.id}>
                <PlayerCard player={player} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

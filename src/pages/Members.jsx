import Tag from '../components/ui/Tag'
import { members } from '../data/mockData'
import './PageHeader.css'
import './Members.css'

export default function Members() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow">Members</div>
          <h1>Who's playing.</h1>
          <p>The full roster of Rally members — see skill level and how long they've been part of the community.</p>
        </div>
      </header>

      <section className="members-section">
        <div className="container">
          <div className="member-table-wrap">
            <table className="member-table">
              <caption className="visually-hidden">List of community members with skill level and join date</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Skill level</th>
                  <th scope="col">Member since</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td><Tag>{m.level}</Tag></td>
                    <td>{m.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

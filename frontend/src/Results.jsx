import { useEffect, useState } from 'react'
import { getAttempts } from './storage/db.js'

export default function Results({ onExit }) {
  const [attempts, setAttempts] = useState([])

  useEffect(() => { getAttempts().then(setAttempts) }, [])

  return (
    <main>
      <h1>Results</h1>
      {attempts.length === 0 && <p>No quizzes finished yet.</p>}
      {[...attempts].reverse().map((a) => (
        <p key={a.date}>{a.activity}: {a.stars}/{a.total} stars, {new Date(a.date).toLocaleString()}{a.slowest !== undefined && `, slowest response ${a.slowest} ms`}</p>
      ))}
      <button className="big" onClick={onExit}>Home</button>
    </main>
  )
}

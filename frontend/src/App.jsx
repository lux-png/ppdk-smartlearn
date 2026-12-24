import { useState } from 'react'
import activities from './activities'
import Results from './Results.jsx'
import QuizRunner from './framework/QuizRunner.jsx'

// Pictures for the home tiles. An activity without one shows a star.
const pictures = { colours: '🔴🟡🔵', shapes: '🔺🟦🟢' }

function Sunny() {
  return (
    <svg width="130" height="130" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#ffd166" stroke="#14213d" strokeWidth="3" />
      <circle cx="36" cy="42" r="5" fill="#14213d" />
      <circle cx="64" cy="42" r="5" fill="#14213d" />
      <path d="M30 60 Q50 80 70 60" fill="none" stroke="#14213d" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [current, setCurrent] = useState(null)

  const [showResults, setShowResults] = useState(false)

  if (showResults) return <Results onExit={() => setShowResults(false)} />
  if (current) return <QuizRunner activity={current} onExit={() => setCurrent(null)} />

  return (
    <main>
      <Sunny />
      <h1>PPDK SmartLearn</h1>
      <p>Hi! What shall we play?</p>
      {activities.map((a) => (
        <button key={a.id} className="tile" onClick={() => setCurrent(a)}>
          <span aria-hidden="true">{pictures[a.id] || '⭐'}</span>
          {a.title}
        </button>
      ))}
      <button className="small" onClick={() => setShowResults(true)}>Teacher results</button>
    </main>
  )
}

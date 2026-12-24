import { useState } from 'react'
import activities from './activities'
import Results from './Results.jsx'
import QuizRunner from './framework/QuizRunner.jsx'

export default function App() {
  const [current, setCurrent] = useState(null)

  const [showResults, setShowResults] = useState(false)

  if (showResults) return <Results onExit={() => setShowResults(false)} />
  if (current) return <QuizRunner activity={current} onExit={() => setCurrent(null)} />

  return (
    <main>
      <h1>PPDK SmartLearn</h1>
      {activities.map((a) => (
        <button key={a.id} className="big" onClick={() => setCurrent(a)}>{a.title}</button>
      ))}
      <button className="small" onClick={() => setShowResults(true)}>Teacher results</button>
    </main>
  )
}

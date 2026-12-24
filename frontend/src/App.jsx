import { useState } from 'react'
import activities from './activities'
import QuizRunner from './framework/QuizRunner.jsx'

export default function App() {
  const [current, setCurrent] = useState(null)

  if (current) return <QuizRunner activity={current} onExit={() => setCurrent(null)} />

  return (
    <main>
      <h1>PPDK SmartLearn</h1>
      {activities.map((a) => (
        <button key={a.id} className="big" onClick={() => setCurrent(a)}>{a.title}</button>
      ))}
    </main>
  )
}

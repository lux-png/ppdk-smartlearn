import { useEffect, useState } from 'react'
import activities from './activities'
import { getAttempts } from './storage/db.js'
import { totalStars } from './storage/students.js'

// Basic access control for the prototype only: the PIN is visible in the code.
const PIN = '2580'

export default function Teacher({ students, onChange, onExit }) {
  const [pin, setPin] = useState('')
  const [name, setName] = useState('')
  const [attempts, setAttempts] = useState([])

  useEffect(() => { getAttempts().then(setAttempts) }, [])

  if (pin !== PIN) {
    return (
      <main>
        <h1>Teacher PIN</h1>
        <input type="password" inputMode="numeric" aria-label="Teacher PIN" value={pin} onChange={(e) => setPin(e.target.value)} />
        {pin.length >= 4 && <p>Wrong PIN</p>}
        <button className="big" onClick={onExit}>Home</button>
      </main>
    )
  }

  function add() {
    if (!name.trim()) return
    onChange([...students, { id: Date.now(), name: name.trim(), assigned: activities.map((a) => a.id) }])
    setName('')
  }

  function toggle(student, id) {
    const assigned = student.assigned.includes(id)
      ? student.assigned.filter((x) => x !== id)
      : [...student.assigned, id]
    onChange(students.map((s) => (s.id === student.id ? { ...s, assigned } : s)))
  }

  function remove(student) {
    onChange(students.filter((s) => s.id !== student.id))
  }

  return (
    <main>
      <h1>Teacher dashboard</h1>
      <input aria-label="Student name" placeholder="Student name" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="small" onClick={add}>Add student</button>
      {students.map((s) => {
        const mine = attempts.filter((a) => a.studentId === s.id)
        const stars = totalStars(mine)
        const possible = mine.reduce((sum, a) => sum + a.total, 0)
        return (
          <section key={s.id}>
            <h2>{s.name}</h2>
            <p>Assigned: {activities.map((a) => (
              <label key={a.id}>
                <input type="checkbox" checked={s.assigned.includes(a.id)} onChange={() => toggle(s, a.id)} /> {a.title}{' '}
              </label>
            ))}</p>
            <p>{mine.length} quizzes, {stars} stars, {stars * 10} points
              {possible > 0 && `, ${Math.round((stars / possible) * 100)}% correct`}</p>
            {[...mine].reverse().map((a) => (
              <p key={a.date}>{a.activity}: {a.stars}/{a.total}, {new Date(a.date).toLocaleString()}, slowest response {a.slowest} ms</p>
            ))}
            <button className="small" onClick={() => remove(s)}>Remove {s.name}</button>
          </section>
        )
      })}
      <button className="big" onClick={onExit}>Log out</button>
    </main>
  )
}

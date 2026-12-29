import { useEffect, useState } from 'react'
import activities from './activities'
import Teacher from './Teacher.jsx'
import { getAttempts } from './storage/db.js'
import { loadStudents, saveStudents, totalStars } from './storage/students.js'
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
  const [students, setStudents] = useState(loadStudents)
  const [student, setStudent] = useState(null)
  const [current, setCurrent] = useState(null)
  const [teacher, setTeacher] = useState(false)
  const [stars, setStars] = useState(0)

  useEffect(() => {
    if (student && !current) {
      getAttempts().then((all) => setStars(totalStars(all.filter((a) => a.studentId === student.id))))
    }
  }, [student, current])

  function update(list) {
    saveStudents(list)
    setStudents(list)
  }

  if (teacher) return <Teacher students={students} onChange={update} onExit={() => setTeacher(false)} />
  if (current) return <QuizRunner activity={current} student={student} onExit={() => setCurrent(null)} />

  if (!student) {
    return (
      <main>
        <Sunny />
        <h1>PPDK SmartLearn</h1>
        <p>Who is playing?</p>
        {students.length === 0 && <p>Ask your teacher to add your name.</p>}
        {students.map((s) => (
          <button key={s.id} className="tile" onClick={() => { setStars(0); setStudent(s) }}>{s.name}</button>
        ))}
        <button className="small" onClick={() => setTeacher(true)}>Teacher</button>
      </main>
    )
  }

  return (
    <main>
      <Sunny />
      <h1>Hi {student.name}!</h1>
      <p>⭐ {stars} stars, {stars * 10} points</p>
      {activities.filter((a) => student.assigned.includes(a.id)).map((a) => (
        <button key={a.id} className="tile" onClick={() => setCurrent(a)}>
          <span aria-hidden="true">{pictures[a.id] || '⭐'}</span>
          {a.title}
        </button>
      ))}
      <button className="small" onClick={() => setStudent(null)}>Log out</button>
    </main>
  )
}

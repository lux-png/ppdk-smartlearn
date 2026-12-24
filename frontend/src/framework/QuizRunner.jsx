import { useEffect, useState } from 'react'
import { saveAttempt } from '../storage/db.js'

function speak(text) {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))
}

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5)

export default function QuizRunner({ activity, onExit }) {
  const [questions] = useState(() =>
    shuffle(activity.questions).map((q) => ({ ...q, options: shuffle(q.options) })))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [stars, setStars] = useState(0)
  const question = questions[index]
  const [saveStatus, setSaveStatus] = useState('Saving...')

  useEffect(() => {
    if (question) return
    saveAttempt({ activity: activity.title, stars, total: questions.length, date: new Date().toISOString() })
      .then(() => setSaveStatus('Score saved'))
      .catch(() => setSaveStatus('Score not saved. Tell your teacher.'))
  }, [question])

  useEffect(() => { if (question) speak(question.prompt) }, [question])

  function choose(label) {
    if (picked) return
    setPicked(label)
    const correct = label === question.answer
    if (correct) setStars(stars + 1)
    speak(correct ? 'Well done!' : `This one is ${question.answer}`)
  }

  function next() {
    setPicked(null)
    setIndex(index + 1)
  }

  if (!question) {
    return (
      <main>
        <h1>Great job!</h1>
        <p className="stars">{'⭐'.repeat(stars)}</p>
        <p>{stars * 10} points</p>
        <p>{saveStatus}</p>
        <button className="big" onClick={onExit}>Home</button>
      </main>
    )
  }

  return (
    <main>
      <h1>{question.prompt}</h1>
      <button className="small" onClick={() => speak(question.prompt)}>🔊 Hear it again</button>
      <div className="grid">
        {question.options.map((o) => (
          <button
            key={o.label}
            aria-label={o.label}
            className={'choice' + (picked && o.label === question.answer ? ' right' : '')}
            style={o.style}
            onClick={() => choose(o.label)}
          />
        ))}
      </div>
      <p aria-live="polite">
        {picked && (picked === question.answer ? '⭐ Well done!' : `This one is ${question.answer}`)}
      </p>
      {picked && <button className="big" onClick={next}>Next</button>}
    </main>
  )
}

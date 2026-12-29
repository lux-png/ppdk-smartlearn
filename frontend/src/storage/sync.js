import { getAttempts } from './db.js'
import { loadStudents } from './students.js'

const URL = 'https://dsrhxaolpuokbvjdduzp.supabase.co/rest/v1/attempts'
const KEY = 'sb_publishable_WUDky1Lt1K5ZaNf6tK7bfA_1xGDyvtA'
const SENT = 'smartlearn-synced'
let busy = false

// Sends every score that is not in the cloud yet. Failed ones are tried again later.
export async function syncAttempts() {
  if (busy || !navigator.onLine) return
  busy = true
  try {
    const sent = new Set(JSON.parse(localStorage.getItem(SENT)) || [])
    const students = loadStudents()
    for (const a of await getAttempts()) {
      const id = `${a.studentId}-${a.date}`
      if (!a.studentId || sent.has(id)) continue
      const response = await fetch(URL, {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          id,
          student: students.find((s) => s.id === a.studentId)?.name,
          activity: a.activity,
          stars: a.stars,
          total: a.total,
          slowest: a.slowest,
          date: a.date,
        }),
      })
      // 409 means the cloud already has this record.
      if (!response.ok && response.status !== 409) {
        console.warn('Sync failed', response.status, await response.text())
        break
      }
      sent.add(id)
      localStorage.setItem(SENT, JSON.stringify([...sent]))
    }
  } catch (error) {
    console.warn('Sync will retry', error)
  } finally {
    busy = false
  }
}

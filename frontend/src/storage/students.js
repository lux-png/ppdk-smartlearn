const KEY = 'smartlearn-students'

export function loadStudents() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export function saveStudents(students) {
  localStorage.setItem(KEY, JSON.stringify(students))
}

export const totalStars = (attempts) => attempts.reduce((sum, a) => sum + a.stars, 0)

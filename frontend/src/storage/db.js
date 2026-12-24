function run(mode, action) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('smartlearn', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('attempts', { autoIncrement: true })
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const tx = open.result.transaction('attempts', mode)
      const request = action(tx.objectStore('attempts'))
      tx.oncomplete = () => { open.result.close(); resolve(request.result) }
      tx.onabort = () => reject(tx.error)
    }
  })
}

export const saveAttempt = (attempt) => run('readwrite', (store) => store.add(attempt))
export const getAttempts = () => run('readonly', (store) => store.getAll())

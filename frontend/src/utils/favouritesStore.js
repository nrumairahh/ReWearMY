// Tiny localStorage-backed store for saved (hearted) listing ids.
// Lives outside React so every ProductCard stays in sync. Storage is wrapped in
// try/catch because it can be blocked (private windows, cleared site data).
const KEY = 'rewearmy:favourites'
const listeners = new Set()

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// useSyncExternalStore needs a stable snapshot: only replace this array on change.
let snapshot = read()

function write(next) {
  snapshot = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Ignore: favourites still work for this page view.
  }
  listeners.forEach((listener) => listener())
}

export const favouritesStore = {
  subscribe(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot: () => snapshot,
  toggle(id) {
    write(snapshot.includes(id) ? snapshot.filter((item) => item !== id) : [...snapshot, id])
  },
}

// Minimal history-API router (pushState + popstate)

const listeners = []

function normalizePath(p) {
  if (!p) return '/'
  try {
    const url = new URL(p, location.origin)
    p = url.pathname + (url.search || '')
  } catch (e) {
    // p may already be a path
  }
  if (!p.startsWith('/')) p = '/' + p
  return p
}

function getPath() {
  return normalizePath(location.pathname + location.search)
}

export function navigate(to) {
  const path = to.startsWith('/') ? to : '/' + to.replace(/^#/, '')
  history.pushState(null, document.title, path)
  emit()
}

export function onRoute(cb) {
  listeners.push(cb)
}

export function offRoute(cb) {
  const i = listeners.indexOf(cb)
  if (i >= 0) listeners.splice(i, 1)
}

function emit() {
  const path = getPath()
  const parts = path.split('/').filter(Boolean)
  const params = {}
  // simple param extraction for /product/:id and /gig/:id
  if ((parts[0] === 'product' || parts[0] === 'gig') && parts[1]) {
    params.id = parts[1]
    params.type = parts[0]
  }
  listeners.forEach(cb => cb({ path, parts, params }))
}

window.addEventListener('popstate', emit)
// initial emit on next tick
setTimeout(emit, 0)

export function currentRoute() { return getPath() }

export default { navigate, onRoute, offRoute, currentRoute }

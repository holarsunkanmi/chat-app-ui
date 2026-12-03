export function timeLabel(ts) {
  return new Date(ts).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })
}

function startOfDay(ts) {
  const d = new Date(ts)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

export function dayLabel(ts, now = Date.now()) {
  const diff = Math.round((startOfDay(now) - startOfDay(ts)) / 86_400_000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return new Date(ts).toLocaleDateString('en', { weekday: 'long' })
  return new Date(ts).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Short label for the conversation list: a time today, otherwise a day or date. */
export function listTimeLabel(ts, now = Date.now()) {
  const day = dayLabel(ts, now)
  if (day === 'Today') return timeLabel(ts)
  if (day === 'Yesterday') return 'Yesterday'
  return new Date(ts).toLocaleDateString('en', { day: 'numeric', month: 'short' })
}

export function sameDay(a, b) {
  return startOfDay(a) === startOfDay(b)
}

export function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}

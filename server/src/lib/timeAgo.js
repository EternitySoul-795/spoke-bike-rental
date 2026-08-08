// SQLite datetime('now') stores UTC 'YYYY-MM-DD HH:MM:SS' with no zone
// suffix — append 'Z' so Date parses it as UTC instead of local time.
export function timeAgo(sqliteUtcString) {
  const then = new Date(sqliteUtcString.replace(' ', 'T') + 'Z').getTime()
  const seconds = Math.max(0, Math.round((Date.now() - then) / 1000))
  if (seconds < 60) return `${seconds}s ago`
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  return `${days}d ago`
}

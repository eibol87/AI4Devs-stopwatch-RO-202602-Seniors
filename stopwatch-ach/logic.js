const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR   = 60 * MS_PER_MINUTE

function formatTime(ms) {
  const hours   = Math.floor(ms / MS_PER_HOUR)
  const minutes = Math.floor(ms / MS_PER_MINUTE) % 60
  const seconds = Math.floor(ms / MS_PER_SECOND) % 60
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function formatMilliseconds(ms) {
  return String(ms % MS_PER_SECOND).padStart(3, '0')
}
function calculateRemaining(total, elapsed) {
  return Math.max(0, total - elapsed)
}
function isFinished(remaining) {
  return remaining === 0
}
function validateInput(value) {
  const seconds = Number(value)
  return value.trim() !== '' && !isNaN(seconds) && seconds > 0
}

module.exports = { formatTime, formatMilliseconds, calculateRemaining, isFinished, validateInput }

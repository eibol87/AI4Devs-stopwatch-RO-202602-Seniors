const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR   = 60 * MS_PER_MINUTE
const TICK_INTERVAL = 10

// --- lógica pura ---

function pad(n) {
  return String(n).padStart(2, '0')
}

function formatTime(ms) {
  const hours   = Math.floor(ms / MS_PER_HOUR)
  const minutes = Math.floor(ms / MS_PER_MINUTE) % 60
  const seconds = Math.floor(ms / MS_PER_SECOND) % 60
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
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

// --- estado cronómetro ---

const stopwatch = {
  elapsed: 0,
  startedAt: null,
  intervalId: null,
}

function isStopwatchRunning() {
  return stopwatch.intervalId !== null
}

function startStopwatch() {
  if (isStopwatchRunning()) return
  stopwatch.startedAt = Date.now() - stopwatch.elapsed
  stopwatch.intervalId = setInterval(tickStopwatch, TICK_INTERVAL)
  updateStartButton('stopwatch', true)
}

function stopStopwatch() {
  if (!isStopwatchRunning()) return
  clearInterval(stopwatch.intervalId)
  stopwatch.intervalId = null
  updateStartButton('stopwatch', false)
}

function resetStopwatch() {
  stopStopwatch()
  stopwatch.elapsed = 0
  renderDisplay('stopwatch-display', 0)
}

function tickStopwatch() {
  stopwatch.elapsed = Date.now() - stopwatch.startedAt
  renderDisplay('stopwatch-display', stopwatch.elapsed)
}

function toggleStopwatch() {
  if (isStopwatchRunning()) {
    stopStopwatch()
  } else {
    startStopwatch()
  }
}

// --- estado cuenta atrás ---

const countdown = {
  total: 0,
  elapsed: 0,
  startedAt: null,
  intervalId: null,
}

function isCountdownRunning() {
  return countdown.intervalId !== null
}

function initCountdownState() {
  const seconds = Number(getCountdownInputValue())
  countdown.total = seconds * MS_PER_SECOND
  countdown.elapsed = 0
}

function startCountdown() {
  if (isCountdownRunning()) return
  if (!validateInput(getCountdownInputValue())) return
  if (!countdown.total) initCountdownState()
  countdown.startedAt = Date.now() - countdown.elapsed
  countdown.intervalId = setInterval(tickCountdown, TICK_INTERVAL)
  updateStartButton('countdown', true)
}

function stopCountdown() {
  if (!isCountdownRunning()) return
  clearInterval(countdown.intervalId)
  countdown.intervalId = null
  updateStartButton('countdown', false)
}

function resetCountdown() {
  stopCountdown()
  countdown.total = 0
  countdown.elapsed = 0
  renderDisplay('countdown-display', 0)
}

function tickCountdown() {
  countdown.elapsed = Date.now() - countdown.startedAt
  const remaining = calculateRemaining(countdown.total, countdown.elapsed)
  renderDisplay('countdown-display', remaining)
  if (isFinished(remaining)) {
    stopCountdown()
  }
}

function toggleCountdown() {
  if (isCountdownRunning()) {
    stopCountdown()
  } else {
    startCountdown()
  }
}

// --- render ---

function renderDisplay(id, ms) {
  document.getElementById(id + '-time').textContent = formatTime(ms)
  document.getElementById(id + '-ms').textContent = formatMilliseconds(ms)
}

function updateStartButton(mode, running) {
  const btn = document.getElementById(mode + '-start')
  btn.textContent = running ? 'Stop' : 'Start'
}

function getCountdownInputValue() {
  return document.getElementById('countdown-input').value
}

// --- eventos ---

document.getElementById('stopwatch-start').addEventListener('click', toggleStopwatch)
document.getElementById('stopwatch-clear').addEventListener('click', resetStopwatch)
document.getElementById('countdown-start').addEventListener('click', toggleCountdown)
document.getElementById('countdown-clear').addEventListener('click', resetCountdown)

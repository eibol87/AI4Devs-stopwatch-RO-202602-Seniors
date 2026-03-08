function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message} | esperado: ${expected}, recibido: ${actual}`)
  }
}

function test(name, fn) {
  try {
    fn()
    console.log(`✅ ${name}`)
  } catch (error) {
    console.error(`❌ ${name}`)
    console.error(`   ${error.message}`)
  }
}

const { formatTime, formatMilliseconds, calculateRemaining, isFinished, validateInput } = require('./logic')

// --- formatTime ---
test('formatTime(0) devuelve "00:00:00"', () => {
  assertEqual(formatTime(0), '00:00:00', 'formatTime(0)')
})
// TODO: formatTime(1000) → "00:00:01"
test('formatTime(1000) devuelve "00:00:01"', () => {
  assertEqual(formatTime(1000), '00:00:01', 'formatTime(1000)')
})
test('formatTime(60000) devuelve "00:01:00"', () => {
  assertEqual(formatTime(60000), '00:01:00', 'formatTime(60000)')
})
// TODO: formatTime(3600000) → "01:00:00"
test('formatTime(3600000) devuelve "01:00:00"', () => {
  assertEqual(formatTime(3600000), '01:00:00', 'formatTime(3600000)')
})
test('formatTime(3661000) devuelve "01:01:01"', () => {
  assertEqual(formatTime(3661000), '01:01:01', 'formatTime(3661000)')
})

// --- formatMilliseconds ---
test('formatMilliseconds(0) devuelve "000"', () => {
  assertEqual(formatMilliseconds(0), '000', 'formatMilliseconds(0)')
})
// TODO: formatMilliseconds(5) → "005"
test('formatMilliseconds(5) devuelve "005"', () => {
  assertEqual(formatMilliseconds(5), '005', 'formatMilliseconds(5)')
})
test('formatMilliseconds(999) devuelve "999"', () => {
  assertEqual(formatMilliseconds(999), '999', 'formatMilliseconds(999)')
})
test('formatMilliseconds(1500) devuelve "500"', () => {
  assertEqual(formatMilliseconds(1500), '500', 'formatMilliseconds(1500)')
})

// --- calculateRemaining ---
test('calculateRemaining(5000, 0) devuelve 5000', () => {
  assertEqual(calculateRemaining(5000, 0), 5000, 'calculateRemaining(5000, 0)')
})
test('calculateRemaining(5000, 3000) devuelve 2000', () => {
  assertEqual(calculateRemaining(5000, 3000), 2000, 'calculateRemaining(5000, 3000)')
})
test('calculateRemaining(5000, 5000) devuelve 0', () => {
  assertEqual(calculateRemaining(5000, 5000), 0, 'calculateRemaining(5000, 5000)')
})
test('calculateRemaining(5000, 6000) devuelve 0 (no negativo)', () => {
  assertEqual(calculateRemaining(5000, 6000), 0, 'calculateRemaining(5000, 6000)')
})

// --- isFinished ---
test('isFinished(0) devuelve true', () => {
  assertEqual(isFinished(0), true, 'isFinished(0)')
})
test('isFinished(1000) devuelve false', () => {
  assertEqual(isFinished(1000), false, 'isFinished(1000)')
})

// --- validateInput ---
test('validateInput("") devuelve false', () => {
  assertEqual(validateInput(''), false, 'validateInput("")')
})
test('validateInput("abc") devuelve false', () => {
  assertEqual(validateInput('abc'), false, 'validateInput("abc")')
})
test('validateInput("-1") devuelve false', () => {
  assertEqual(validateInput('-1'), false, 'validateInput("-1")')
})
test('validateInput("0") devuelve false', () => {
  assertEqual(validateInput('0'), false, 'validateInput("0")')
})
test('validateInput("60") devuelve true', () => {
  assertEqual(validateInput('60'), true, 'validateInput("60")')
})

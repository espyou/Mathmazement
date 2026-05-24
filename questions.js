// Question generators for all 7 worlds

export function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function choices(correct, min, max) {
  const pool = []
  for (let n = min; n <= max; n++) if (n !== correct) pool.push(n)
  return shuffle([correct, ...shuffle(pool).slice(0, 3)])
}

// ── World 1: Counting Cove ──────────────────────────────────────────

function w1q1() {
  const n = rand(1, 10)
  return { type: 'multiple_choice', prompt: 'Which number is this?', display: { bigNumber: n }, answer: n, choices: choices(n, 1, 10) }
}

function w1q2(diff) {
  const max = 5 + diff * 3
  const n = rand(Math.max(1, max - 3), max)
  const e = shuffle(['🦀','🐠','🐚','⭐','🐙','🦞','🦐','🐡'])[0]
  return { type: 'count_objects', prompt: `How many ${e} do you see?`, display: { emoji: e, count: n }, answer: n, choices: choices(n, Math.max(1, n - 3), n + 4) }
}

function w1q3(diff) {
  const start = rand(1, 16)
  const blankPos = diff % 4
  const seq = [start, start+1, start+2, start+3]
  const answer = seq[blankPos]
  const display = seq.map((n, i) => i === blankPos ? '___' : String(n)).join(' , ')
  return { type: 'numeric', prompt: `Fill in the blank:\n${display}`, answer }
}

function w1q4(diff) {
  const step = diff < 2 ? 2 : 5
  const start = rand(0, step === 2 ? 8 : 4) * step
  const blankPos = diff % 2 === 0 ? 2 : 3
  const seq = [start, start+step, start+step*2, start+step*3]
  const answer = seq[blankPos]
  const display = seq.map((n, i) => i === blankPos ? '___' : String(n)).join(' , ')
  return { type: 'numeric', prompt: `Fill in the blank:\n${display}`, answer }
}

// ── World 2: Addition Amazon ────────────────────────────────────────

function w2(level, diff) {
  let a, b
  if (level === 1) { a = rand(1, 4); b = rand(1, 5 - a) }
  else if (level === 2) { a = rand(1, 9); b = rand(1, 10 - a) }
  else if (level === 3) { a = rand(3, 13); b = rand(3, 20 - a) }
  else { a = rand(11, 28); b = rand(1, 9) }
  return { type: 'numeric', prompt: `${a} + ${b} = ?`, answer: a + b }
}

// ── World 3: Subtraction Swamp ──────────────────────────────────────

function w3(level, diff) {
  let a, b
  if (level === 1) { b = rand(1, 4); a = rand(b + 1, 5) }
  else if (level === 2) { b = rand(1, 8); a = rand(b + 1, 10) }
  else if (level === 3) { b = rand(2, 9); a = rand(b + 2, 20) }
  else { b = rand(1, 9); a = rand(b + 10, 29) }
  return { type: 'numeric', prompt: `${a} − ${b} = ?`, answer: a - b }
}

// ── World 4: Multiplication Mountain ───────────────────────────────

function w4(level, diff) {
  if (level === 1) {
    const g = rand(2, 5), n = rand(2, 5)
    return { type: 'numeric', prompt: `${g} groups of ${n} = ?`, answer: g * n }
  }
  const tables = { 2: [2,5], 3: [3,4], 4: [6,7,8,9] }
  const a = shuffle(tables[Math.min(level, 4)])[0], b = rand(2, 10)
  return { type: 'numeric', prompt: `${a} × ${b} = ?`, answer: a * b }
}

// ── World 5: Division Desert ────────────────────────────────────────

function w5(level, diff) {
  if (level === 5 || diff === 4) {
    // Remainders
    const b = rand(2, 9), q = rand(2, 6), r = rand(1, b - 1)
    return { type: 'remainder', prompt: `${b * q + r} ÷ ${b} = ?`, answer: q, remainder: r }
  }
  const divisors = { 1: [2,3,4], 2: [2,5], 3: [3,4], 4: [6,7,8,9] }
  const b = shuffle(divisors[Math.min(level, 4)])[0], q = rand(2, 9)
  return { type: 'numeric', prompt: `${b * q} ÷ ${b} = ?`, answer: q }
}

// ── World 6: Big Numbers Bayou ──────────────────────────────────────

function w6(level, diff) {
  if (level === 1) { const a = rand(14, 49), b = rand(6, 40); return { type: 'numeric', prompt: `${a} + ${b} = ?`, answer: a + b } }
  if (level === 2) { const b = rand(10, 30), a = rand(b + 5, b + 40); return { type: 'numeric', prompt: `${a} − ${b} = ?`, answer: a - b } }
  if (level === 3) { const a = rand(11, 25), b = rand(2, 9); return { type: 'numeric', prompt: `${a} × ${b} = ?`, answer: a * b } }
  const b = rand(2, 9), q = rand(5, 10), r = rand(1, b - 1)
  return { type: 'remainder', prompt: `${b * q + r} ÷ ${b} = ?`, answer: q, remainder: r }
}

// ── World 7: Enchanted Forest ───────────────────────────────────────

function w7(level, diff) {
  if (level === 1) {
    const a = rand(20, 75), b = rand(10, 35), add = Math.random() > 0.5
    return { type: 'numeric', prompt: add ? `${a} + ${b} = ?` : `${a + b} − ${a} = ?`, answer: add ? a + b : b }
  }
  if (level === 2) {
    if (Math.random() > 0.5) { const a = rand(2, 12), b = rand(2, 12); return { type: 'numeric', prompt: `${a} × ${b} = ?`, answer: a * b } }
    const b = rand(2, 9), q = rand(2, 9); return { type: 'numeric', prompt: `${b * q} ÷ ${b} = ?`, answer: q }
  }
  if (level === 3) {
    const total = rand(20, 36), give = rand(3, 8), groups = rand(2, 4)
    const each = Math.floor((total - give) / groups)
    return { type: 'numeric', prompt: `${total} apples, give away ${give}, split the rest into ${groups} groups — how many each?`, answer: each }
  }
  // Level 4 & boss: hard mixed
  const pick = rand(0, 2)
  if (pick === 0) { const a = rand(35, 85), b = rand(15, 45); return { type: 'numeric', prompt: `${a} + ${b} = ?`, answer: a + b } }
  if (pick === 1) { const a = rand(50, 99), b = rand(10, 45); return { type: 'numeric', prompt: `${a} − ${b} = ?`, answer: a - b } }
  const a = rand(3, 12), b = rand(3, 12); return { type: 'numeric', prompt: `${a} × ${b} = ?`, answer: a * b }
}

// ── Main export ─────────────────────────────────────────────────────

export function makeQuestion(worldId, levelNum, difficulty = 0) {
  // Boss (level 5) cycles through all levels for variety
  if (levelNum === 5) {
    const pseudo = (difficulty % 4) + 1
    return makeQuestion(worldId, pseudo, difficulty)
  }
  switch (worldId) {
    case 1:
      if (levelNum === 1) return w1q1()
      if (levelNum === 2) return w1q2(difficulty)
      if (levelNum === 3) return w1q3(difficulty)
      if (levelNum === 4) return w1q4(difficulty)
      break
    case 2: return w2(levelNum, difficulty)
    case 3: return w3(levelNum, difficulty)
    case 4: return w4(levelNum, difficulty)
    case 5: return w5(levelNum, difficulty)
    case 6: return w6(levelNum, difficulty)
    case 7: return w7(levelNum, difficulty)
  }
}

export function makeLevel(worldId, levelNum) {
  const count = levelNum === 5 ? 5 : 4
  return Array.from({ length: count }, (_, i) => makeQuestion(worldId, levelNum, i))
}

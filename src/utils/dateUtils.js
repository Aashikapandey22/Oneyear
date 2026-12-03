/**
 * Real local-calendar date utilities for:
 *  - Relationship start: 4 December 2025
 *  - 365-day symbolic graph: 4 December 2025 through 3 December 2026 (365 cells)
 *  - First Anniversary milestone: 4 December 2026
 */

export const RELATIONSHIP_START = { year: 2025, month: 11, day: 4 } // Month 11 = December
export const FIRST_ANNIVERSARY = { year: 2026, month: 11, day: 4 }

export function makeLocalDate(year, monthIndex, day) {
  return new Date(year, monthIndex, day, 0, 0, 0, 0)
}

export function formatReadableDate(date) {
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatLongDate(date) {
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

// Symbolic poetic notes mapped to key calendar beats (no fabricated personal claims)
const SYMBOLIC_MILESTONES = {
  '2025-12-04': { tag: 'Day 001', note: 'Chapter One Begins — 04 Dec 2025', level: 4, isMilestone: true },
  '2025-12-25': { tag: 'Winter', note: 'Warm winter light together', level: 4, isMilestone: true },
  '2026-01-01': { tag: 'New Year', note: 'First New Year in our little universe', level: 4, isMilestone: true },
  '2026-02-14': { tag: 'Feb 14', note: 'Valentine notes & dusty-rose ink', level: 4, isMilestone: true },
  '2026-03-14': { tag: 'Day 100', note: '100 days of choosing each other', level: 4, isMilestone: true },
  '2026-06-04': { tag: 'Halfway', note: 'Six months — halfway around the sun', level: 4, isMilestone: true },
  '2026-08-22': { tag: 'Day 262', note: 'Late-night calls & saved songs', level: 3, isMilestone: true },
  '2026-09-29': { tag: 'Day 300', note: '300 days & counting', level: 4, isMilestone: true },
  '2026-12-03': { tag: 'Day 365', note: 'Eve of our first year — 365th day', level: 4, isMilestone: true },
}

function toIsoKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Deterministic shade level (0..4) for visual variety across the symbolic 365-day graph.
 */
function deterministicShade(dayIndex) {
  const wave = Math.sin(dayIndex * 0.41) + Math.cos(dayIndex * 0.17)
  if (wave > 1.15) return 4
  if (wave > 0.45) return 3
  if (wave > -0.25) return 2
  if (wave > -0.95) return 1
  return 0
}

/**
 * Generates the exact 365 daily cells (04 Dec 2025 – 03 Dec 2026) grouped into
 * Sunday-to-Saturday calendar columns just like a GitHub contribution matrix,
 * plus the separate 04 Dec 2026 anniversary milestone cell.
 */
export function generateContributionCalendar() {
  const start = makeLocalDate(RELATIONSHIP_START.year, RELATIONSHIP_START.month, RELATIONSHIP_START.day)
  const cells = []

  for (let i = 0; i < 365; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const key = toIsoKey(d)
    const milestone = SYMBOLIC_MILESTONES[key]
    cells.push({
      index: i,
      dayNumber: i + 1,
      date: d,
      isoKey: key,
      label: formatReadableDate(d),
      weekday: d.getDay(), // 0 = Sun ... 6 = Sat
      level: milestone ? milestone.level : deterministicShade(i),
      isMilestone: Boolean(milestone?.isMilestone),
      milestoneTag: milestone?.tag || null,
      note: milestone?.note || `Day ${i + 1} in our little universe`,
    })
  }

  // Group into 7-row columns
  const startWeekday = cells[0].weekday // Dec 4, 2025 = Thursday (4)
  const padded = [
    ...Array.from({ length: startWeekday }, () => null),
    ...cells,
  ]

  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    const col = padded.slice(i, i + 7)
    while (col.length < 7) col.push(null)
    weeks.push(col)
  }

  // Month labels placed over the column where each month begins
  const monthLabels = []
  let lastMonthKey = ''
  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((cell) => cell !== null)
    if (!firstValid) return
    const mKey = `${firstValid.date.getFullYear()}-${firstValid.date.getMonth()}`
    if (mKey !== lastMonthKey) {
      const mShort = MONTH_SHORT[firstValid.date.getMonth()]
      const label =
        firstValid.date.getMonth() === 11
          ? `${mShort} '${String(firstValid.date.getFullYear()).slice(-2)}`
          : mShort
      monthLabels.push({ colIndex, label })
      lastMonthKey = mKey
    }
  })

  const anniversaryDate = makeLocalDate(
    FIRST_ANNIVERSARY.year,
    FIRST_ANNIVERSARY.month,
    FIRST_ANNIVERSARY.day
  )

  return {
    cells,
    weeks,
    monthLabels,
    totalDays: cells.length,
    anniversaryMilestone: {
      date: anniversaryDate,
      isoKey: toIsoKey(anniversaryDate),
      label: formatReadableDate(anniversaryDate),
      title: '1st Anniversary — 04 Dec 2026',
    },
  }
}

/**
 * Computes live countdown or completed anniversary state relative to local system time.
 */
export function getAnniversaryStatus(now = new Date()) {
  const start = makeLocalDate(
    RELATIONSHIP_START.year,
    RELATIONSHIP_START.month,
    RELATIONSHIP_START.day
  )
  const anniversary = makeLocalDate(
    FIRST_ANNIVERSARY.year,
    FIRST_ANNIVERSARY.month,
    FIRST_ANNIVERSARY.day
  )

  const diffMs = anniversary.getTime() - now.getTime()
  const isAnniversaryReached = diffMs <= 0

  // Elapsed days since Dec 4, 2025 (capped cleanly for display context)
  const elapsedMs = Math.max(0, now.getTime() - start.getTime())
  const daysTogether = Math.floor(elapsedMs / (1000 * 60 * 60 * 24))

  if (isAnniversaryReached) {
    const daysSinceAnniversary = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60 * 24))
    return {
      isAnniversaryReached: true,
      isExactAnniversaryDay: daysSinceAnniversary === 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      daysTogether,
      daysSinceAnniversary,
      targetDateLabel: '04 December 2026',
    }
  }

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    isAnniversaryReached: false,
    isExactAnniversaryDay: false,
    days,
    hours,
    minutes,
    seconds,
    daysTogether,
    daysSinceAnniversary: 0,
    targetDateLabel: '04 December 2026',
  }
}

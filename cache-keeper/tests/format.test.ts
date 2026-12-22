// Scenarios for hooks/format.ts (the "expired ... ago" wording). No dependencies.
// From cache-keeper/:
//   node --experimental-strip-types tests/format.test.ts
// Prints one line per scenario and exits non-zero if any fails.

// @ts-ignore
import { ago } from '../hooks/format.ts'

declare const console: { log(...a: unknown[]): void }
declare const process: { exitCode?: number }

let passed = 0
const failures: string[] = []
function check(name: string, got: unknown, want: unknown) {
  const g = JSON.stringify(got)
  const w = JSON.stringify(want)
  if (g === w) {
    passed++
    console.log(`  ok    ${name}`)
  } else {
    failures.push(name)
    console.log(`  FAIL  ${name}\n          got  ${g}\n          want ${w}`)
  }
}

// Expected values are worked out by hand, never by calling ago().
check('0 s', ago(0), 'under a minute')
check('59 s', ago(59), 'under a minute')
check('negative clamps to zero', ago(-30), 'under a minute')
check('NaN clamps to zero', ago(Number.NaN), 'under a minute')
check('60 s is one minute', ago(60), '1 minute')
check('119 s is one minute', ago(119), '1 minute')
check('120 s is 2 minutes', ago(120), '2 minutes')
check('59 min 59 s', ago(3599), '59 minutes')
check('3600 s is 1 hour', ago(3600), '1 hour')
check('3660 s is 1 hour 1 minute', ago(3660), '1 hour 1 minute')
check('2 h 5 min', ago(2 * 3600 + 5 * 60), '2 hours 5 minutes')
check('23 h 59 min', ago(86399), '23 hours 59 minutes')
check('86400 s is 1 day', ago(86400), '1 day')
check('1 day 1 hour', ago(86400 + 3600), '1 day 1 hour')
// The screenshot value: 6942 min 49 s = 416 569 s = 4 days 19 h 42 min 49 s.
check('6942:49 from the old format', ago(6942 * 60 + 49), '4 days 19 hours')
// 9589 min 52 s = 575 392 s = 6 days 15 h 49 min 52 s.
check('9589:52 from the old format', ago(9589 * 60 + 52), '6 days 15 hours')

console.log(`${passed} passed, ${failures.length} failed`)
if (failures.length > 0) {
  process.exitCode = 1
}

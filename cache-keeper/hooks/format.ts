// Human-readable elapsed time for the cold-send guard message. The warm
// countdown keeps mm:ss (it never exceeds the cache lifetime); a lapsed cache
// can be days old, where mm:ss reads as nonsense ("6942:49").

const unit = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export function ago(seconds: number): string {
  const s = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0
  const mins = Math.floor(s / 60)
  if (mins < 1) {
    return 'under a minute'
  }
  if (mins < 60) {
    return unit(mins, 'minute')
  }
  const hours = Math.floor(mins / 60)
  if (hours < 24) {
    const m = mins % 60
    return m === 0 ? unit(hours, 'hour') : `${unit(hours, 'hour')} ${unit(m, 'minute')}`
  }
  const days = Math.floor(hours / 24)
  const h = hours % 24
  return h === 0 ? unit(days, 'day') : `${unit(days, 'day')} ${unit(h, 'hour')}`
}

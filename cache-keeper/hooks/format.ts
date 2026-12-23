// Wording for messages the mod prints, kept free of the engine so tests can run it.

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

// Why /handoff wrote no file, by the engine's fork result (ModelForkResult).
// `nothing-to-fork` does not mean an empty chat: the engine holds no finished
// turn to copy, which is also true of a long chat just reopened or resumed.
export function noHandoff(r: { reason: string; status?: number | null; error?: string }): string {
  const lead = 'Cache Keeper: no handoff written, HANDOFF.md is unchanged.'
  switch (r.reason) {
    case 'nothing-to-fork':
      return (
        `${lead} Claude Code has no finished reply to work from yet, which also happens when a long ` +
        `chat is reopened. Send any message, wait for the reply to finish, then run /handoff again. ` +
        `If it still fails, ask Claude to write the handoff in the chat. (nothing-to-fork)`
      )
    case 'api-error': {
      const detail = [r.status, r.error].filter(x => x !== undefined && x !== null).join(' ')
      return `${lead} The API request failed${detail === '' ? '' : ` (${detail})`}. Try /handoff again in a moment.`
    }
    case 'empty-reply':
      return `${lead} The model sent back no text. Try /handoff again.`
    case 'aborted':
      return `${lead} The request was interrupted. Run /handoff again.`
    default:
      return `${lead} Reason: ${r.reason}.`
  }
}

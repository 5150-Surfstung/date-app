'use client'

// MO's notebook. As she hears each answer she writes it down in the member's
// own words, so they watch what she took away while it happens and can fix
// any line before anything is saved. On a phone it is one strip under her
// face (the newest line); on a wide screen the whole page sits beside the
// question. The same page is what "Look right?" shows at the end.
import { Fragment, useEffect, useRef, useState } from 'react'
import { QUESTIONS } from '@/lib/questions'

// What she jots in front of each answer.
export const NOTE: Record<string, string> = {
  conflict_impulse: 'In a fight',
  pull_away: 'When they pull away',
  saturday: 'Saturdays',
  life_stage: 'Right now',
  looking_for: 'Looking for',
  commitment: 'Commitment',
  misread: 'People miss',
  non_negotiables: 'Won’t bend on',
}

const said = (a: Record<string, string>, id: string) => (a[id] ?? '').trim()
export const written = (a: Record<string, string>) => QUESTIONS.filter((q) => said(a, q.id)).length

/** Words arrive one after another, the way a pen crosses a page. Readable at once with motion off. */
export function Written({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(/\s+/).filter(Boolean)
  // The words there when the line first appears arrive one after another. A word added later (someone still talking or typing) shows at once.
  const first = useRef(words.length)
  return (
    <span className="write" style={{ ['--w0' as string]: `${delay}ms` }}>
      {words.map((w, i) => (
        <Fragment key={i}><span style={{ ['--i' as string]: i < first.current ? Math.min(i, 24) : 0 }}>{w}</span>{' '}</Fragment>
      ))}
    </span>
  )
}

// The line she wrote most recently. Coming back to a half-done interview, it is the last one answered.
function useNewest(answers: Record<string, string>) {
  const prev = useRef(answers)
  const [id, setId] = useState<string | null>(null)
  useEffect(() => {
    const changed = QUESTIONS.filter((q) => said(answers, q.id) && said(answers, q.id) !== said(prev.current, q.id))
    prev.current = answers
    if (changed.length) setId(changed[changed.length - 1].id)
  }, [answers])
  if (id && said(answers, id)) return id
  return [...QUESTIONS].reverse().find((q) => said(answers, q.id))?.id ?? null
}

// A long answer in their own words: show where the pen is now, not where it started.
// (A picked option is shown from its start; the strip cuts the end if it runs long.)
function tail(text: string, max = 36) {
  if (text.length <= max) return text
  const cut = text.slice(text.length - max)
  return `…${cut.slice(cut.indexOf(' ') + 1)}`
}

/** One strip under her face: the newest line, and how many she has. Tap it to see the page. */
export function MoStrip({ answers, onOpen }: { answers: Record<string, string>; onOpen?: () => void }) {
  const id = useNewest(answers)
  const q = QUESTIONS.find((x) => x.id === id)
  const n = written(answers)
  const inner = (
    <>
      <span className="flex-1 min-w-0 font-hand text-[1.7rem] leading-[1.05] text-[#141414] line-clamp-2 pt-1">
        {q
          ? <Written key={q.kind === 'choice' ? `${q.id}:${answers[q.id]}` : q.id} text={`${NOTE[q.id]} — “${q.kind === 'text' ? tail(said(answers, q.id)) : said(answers, q.id)}”`} />
          : <span className="text-[#141414]/45">I’ll write down what I hear.</span>}
      </span>
      <span className="shrink-0 self-end pb-1 text-xs font-extrabold tabular-nums text-[#141414]/45">{n} of {QUESTIONS.length}</span>
    </>
  )
  const box = 'w-full min-h-[4.25rem] flex items-center gap-3 text-left bg-white rounded-2xl border border-[#141414]/10 px-4 py-2'
  return onOpen && n > 0
    ? <button type="button" onClick={onOpen} aria-label={`MO’s notes, ${n} of ${QUESTIONS.length}. Open the page.`} className={`${box} hover:border-[#141414]/40 transition-colors`}>{inner}</button>
    : <div className={box}>{inner}</div>
}

/** Her whole page. `review` shows every question so a missing one can be added; otherwise only what she has written. */
export function MoPage({ answers, onFix, review }: { answers: Record<string, string>; onFix?: (index: number) => void; review?: boolean }) {
  const rows = QUESTIONS.map((q, n) => ({ q, n, a: said(answers, q.id) })).filter((r) => review || r.a)
  return (
    <ol className="mo-page rounded-2xl border border-[#141414]/10 px-5 pt-[0.55rem] pb-[2.75rem]">
      {rows.length === 0 && <li className="font-hand text-[1.7rem] leading-[2.75rem] text-[#141414]/40">I’ll write down what I hear.</li>}
      {rows.map(({ q, n, a }) => {
        const line = (
          <span className="block font-hand text-[1.7rem] leading-[2.75rem] text-[#141414]">
            <span className="text-[#141414]/55">{NOTE[q.id]} — </span>
            {a
              ? (review ? <>“{a}”</> : <Written key={q.kind === 'choice' ? a : q.id} text={`“${a}”`} />)
              : <span className="font-display text-sm font-extrabold text-ob align-middle whitespace-nowrap">tap to add</span>}
          </span>
        )
        return (
          <li key={q.id}>
            {onFix
              ? <button type="button" onClick={() => onFix(n)} className="block w-full text-left rounded-lg hover:bg-[#141414]/[0.04] -mx-2 px-2">{line}</button>
              : line}
          </li>
        )
      })}
    </ol>
  )
}

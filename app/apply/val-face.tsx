'use client'

// MO's face wherever she talks with you: the frame where she is listening,
// chin on her hand. The bars show when she's talking. If the image can't load, the slash mark stands in, so there is
// never an empty circle. She is an AI character and is labelled as one
// wherever she introduces herself (see ValIs).
import { useState } from 'react'

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function ValFace({ speaking, small }: { speaking: boolean; small?: boolean }) {
  const [ok, setOk] = useState(true)
  const size = small ? 'w-12 h-12 text-2xl' : 'w-24 h-24 text-4xl'
  return (
    <div className="relative shrink-0">
      <div className={`${size} rounded-full bg-ob text-white grid place-items-center font-display font-extrabold overflow-hidden ring-ob transition-shadow ${speaking ? 'ring-4' : 'ring-2'}`}>
        {ok
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={`${base}/mo/listening.webp`} alt="MO" width={204} height={204} className="w-full h-full object-cover" onError={() => setOk(false)} />
          : '/'}
      </div>
      <div className={`absolute -bottom-1 -right-1 flex items-end gap-[2px] h-4 px-1 rounded-full bg-[#141414] ${speaking ? '' : 'opacity-0'} transition-opacity`} aria-hidden>
        {[0, 1, 2].map((n) => <span key={n} className="w-[3px] bg-white rounded-full animate-[valbar_0.9s_ease-in-out_infinite]" style={{ height: 10, animationDelay: `${n * 0.15}s` }} />)}
      </div>
    </div>
  )
}

/** The plain-words line that goes with her face the first time a member meets her. */
export function ValIs() {
  return <p className="mt-3 text-sm font-semibold text-[#141414]/60">MO is an AI matchmaker. A person approves every member.</p>
}

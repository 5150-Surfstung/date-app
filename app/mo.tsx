'use client'

// MO, front and center: her portrait, the line she writes to you, and the one
// way in. She is an AI character and is labelled as one beside her name, in
// her own first line, and wherever else a member first meets her.
import { useState } from 'react'
import Link from 'next/link'
import { VAL } from '@/lib/val'
import { Written } from './apply/mo-notes'

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

// Her name, with what she is right beside it. Never one without the other.
function MoName({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <div className="font-display font-extrabold text-6xl lg:text-7xl leading-[0.85] tracking-[-0.04em]">MO</div>
      <div className="mb-0.5 rounded-full border-2 border-[#141414] bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] whitespace-nowrap">AI matchmaker</div>
    </div>
  )
}

export function MoHero({ applyHref, onMore, venue, carryOn }: {
  applyHref: string
  onMore: () => void
  venue?: { slug: string; name: string } | null
  /** The page's script taking over from the first paint: her pen carries on where it was, it doesn't start the line again. */
  carryOn?: boolean
}) {
  const [delay] = useState(() => (carryOn && typeof performance !== 'undefined' ? Math.round(350 - performance.now()) : 350))
  return (
    <div className="min-h-[100dvh] flex flex-col lg:grid lg:grid-cols-[minmax(0,44vw)_minmax(0,1fr)]">
      {/* Her picture runs to the edges of the screen, so nothing looks cut off. */}
      <div className="relative h-[42dvh] min-h-[230px] lg:h-auto lg:min-h-[100dvh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/mo/portrait.webp`} alt="MO, the AI matchmaker at /date" width={900} height={930} fetchPriority="high" decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[32%_26%] lg:object-[40%_30%]" />
        {/* Keeps the /date mark readable where it crosses her hair on a phone. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/90 to-white/0 lg:hidden" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 lg:h-1/3 bg-gradient-to-t from-white to-white/0" />
        <MoName className="hidden lg:flex absolute left-12 bottom-10" />
      </div>

      <div className="relative flex-1 flex flex-col lg:justify-center px-6 sm:px-12 pb-10 lg:py-28 lg:pl-14 lg:pr-28 lg:max-w-3xl">
        {/* On a phone her name sits across the bottom edge of the picture. */}
        <MoName className="lg:hidden -mt-8" />
        {venue && (
          <Link href={`/spot/${venue.slug}`} className="self-start mt-5 lg:mt-0 lg:mb-6 border-2 border-[#141414] rounded-2xl px-5 py-3 max-w-lg block">
            <span className="block text-xs tracking-[0.2em] uppercase font-semibold text-ob">You&rsquo;re at a /date spot</span>
            <span className="block font-display font-extrabold text-2xl tracking-tight">{venue.name}</span>
          </Link>
        )}
        <h1 className="mt-4 lg:mt-0 font-hand text-[2.5rem] [@media(max-height:600px)_and_(max-width:639px)]:text-[2.1rem] sm:text-6xl lg:text-[4.2rem] leading-[0.96] max-w-[19ch] [text-wrap:balance]">
          <Written text={VAL.hello} delay={delay} />
        </h1>
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3">
          <Link href={applyHref} className="shine bg-ob text-white text-lg font-extrabold rounded-full px-12 py-5 text-center active:scale-[0.97] transition-transform">Talk with MO</Link>
          <button type="button" onClick={onMore} className="tap self-start sm:self-auto text-base font-semibold underline underline-offset-4 decoration-2 text-[#141414]/70">How /date works</button>
        </div>
        <p className="mt-4 text-sm text-[#141414]/55 max-w-md">A person approves every member. Eight questions, three photos and sixty seconds of your voice: about five minutes.</p>
      </div>
    </div>
  )
}

/** What the homepage shows before its script has loaded: her, already there. The live page takes over in place. */
export function MoFirstPaint() {
  return (
    <main className="on-light relative bg-white text-[#141414]">
      <header className="fixed top-0 inset-x-0 z-30 px-6 sm:px-12 pt-[max(1.5rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between">
        <span className="font-display font-extrabold text-3xl tracking-tight">/date</span>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline text-xs sm:text-sm tracking-[0.2em] uppercase font-medium opacity-70">Charleston &middot; Season I</span>
          <Link href="/login/" className="text-sm font-extrabold border-2 border-current rounded-full px-4 py-2.5">Log in</Link>
        </div>
      </header>
      <MoHero applyHref="/apply" onMore={() => {}} />
    </main>
  )
}

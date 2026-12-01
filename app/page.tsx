import { Suspense } from 'react'
import LandingContent from './landing-content'
import { MoFirstPaint } from './mo'
import { hand } from './hand'

// The homepage needs the address bar (a venue's ?v= link), so its live version
// renders in the browser. Until that script arrives, MO is already on screen.
export default function Landing() {
  return (
    <div className={hand.variable}>
      <Suspense fallback={<MoFirstPaint />}>
        <LandingContent />
      </Suspense>
    </div>
  )
}

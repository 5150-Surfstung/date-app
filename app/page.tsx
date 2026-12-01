import { Suspense } from 'react'
import LandingContent from './landing-content'
import { MoFirstPaint } from './mo'

// The homepage needs the address bar (a venue's ?v= link), so its live version
// renders in the browser. Until that script arrives, MO is already on screen.
export default function Landing() {
  return (
    <Suspense fallback={<MoFirstPaint />}>
      <LandingContent />
    </Suspense>
  )
}

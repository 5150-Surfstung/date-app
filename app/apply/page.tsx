import { Suspense } from 'react'
import IntakeFlow from './intake-flow'
import { hand } from '../hand'

export const metadata = {
  title: '/date — Apply',
}

export default function ApplyPage() {
  return (
    <div className={hand.variable}>
      <Suspense>
        <IntakeFlow />
      </Suspense>
    </div>
  )
}

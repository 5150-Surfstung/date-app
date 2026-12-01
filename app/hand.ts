import { Reenie_Beanie } from 'next/font/google'

// MO's handwriting. Only the pages that show it (the homepage and /apply) import
// this, so no other page downloads the font.
export const hand = Reenie_Beanie({ subsets: ['latin'], weight: '400', variable: '--font-hand', display: 'swap' })

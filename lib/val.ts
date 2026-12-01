import type { SupabaseClient } from '@supabase/supabase-js'

// MO's voice in the app. See MO.md for the operating manual; every
// string here follows it. First person, short, signed.

export const VAL = {
  name: 'MO',
  handle: 'val',            // her /name in the database is still /val
  // The line that goes wherever a member first meets her.
  is: 'MO is an AI matchmaker. A person approves every member.',
  hello: 'Hi, I’m MO. I’m an AI matchmaker, so I won’t be your date, but I’m very good at finding one.',
  sign: '— MO',

  heySent: (name: string) =>
    `Sent. I'll show ${name} your /vibe and ask. If it's a yes, you'll hear from me. If not, nothing happens and they never know.`,

  claimed: (handle: string) =>
    `/${handle} is yours. Give it out instead of your number. Anyone with it can send you a /hey — I'll show you their /vibe first, and they hear nothing until you say yes.`,

  privateWall: `This /name is private. Introductions come through me only.`,

  spotIn: `You're in. If someone here catches your eye, tell me. They never hear about it unless it's mutual.`,

  spotNoticed: `Got it. If it's mutual, you'll hear from me. If not, nothing happens and they never know. Enjoy your night.`,

  applied: `I read every /vibe, and a person at /date approves every member. When your Season is ready to begin, you'll hear from me — and not before. No noise in between.`,

  valWall: `I'm MO, the AI matchmaker here. Send me a /hey for help, an intro, or to tell me something didn't work. A person at /date reads every one.`,
}

// MO's brain, server-side. Returns '' when the key isn't configured, so
// callers fall back to templates.
export async function askVal(client: SupabaseClient, body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const { data, error } = await client.functions.invoke('val', { body })
  if (error) return {}
  return (data as Record<string, unknown>) ?? {}
}

// MO's emails. Fire-and-forget; the function is idempotent per event.
export function notify(client: SupabaseClient | null, body: Record<string, unknown>) {
  client?.functions.invoke('notify', { body }).catch(() => {})
}

// Same function, but wait for the answer. Used by /status and the console.
export async function notifyNow(client: SupabaseClient | null, body: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  if (!client) return null
  const { data, error } = await client.functions.invoke('notify', { body })
  if (error) return null
  return (data as Record<string, unknown>) ?? null
}

// What's wired, as booleans. Never values.
export type Wiring = { resend: boolean; anthropic: boolean; push: boolean; from: string; site: string }
export async function wiring(client: SupabaseClient | null): Promise<Wiring | null> {
  const r = await notifyNow(client, { kind: 'status' })
  return r && typeof r.resend === 'boolean' ? (r as Wiring) : null
}

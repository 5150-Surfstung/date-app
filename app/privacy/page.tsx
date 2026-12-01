import Link from 'next/link'

export const metadata = { title: '/date — Privacy' }

export default function Privacy() {
  return (
    <main className="page min-h-dvh bg-white text-[#141414] px-6 sm:px-12 py-10">
      <Link href="/" className="font-display font-extrabold text-2xl tracking-tight">/date</Link>
      <article className="mt-10 max-w-2xl grid gap-5 text-base leading-relaxed">
        <h1 className="font-display font-extrabold text-4xl tracking-tight">Privacy, in plain words.</h1>
        <p className="text-sm text-[#141414]/60">Draft for legal review. This is what we do; a lawyer will make it a policy.</p>
        <p><b>What we collect.</b> Your /name, email, first name, age, neighborhood, who you are and who you&rsquo;re seeking, your eight answers, your photos, and your sixty-second voice note. At /spots: that you checked in, any &ldquo;I noticed someone&rdquo; or /missed note, and, if you check in by location, where your phone was at that moment. Location is read only when you tap &ldquo;I&rsquo;m here&rdquo; or open the app after allowing it. Never in the background.</p>
        <p><b>Who sees what.</b> Your /name page shows your /name, your /tag and your first name. Nothing else, to anyone. Your /vibe (answers, photos, voice) is shown to approved members in your pool, to anyone you send a /hey, and to anyone MO introduces you to, with photos the way you chose: all of them, just your lead, or none until you&rsquo;re talking. Other members never see who is checked in anywhere; people at /date can.</p>
        <p><b>MO.</b> MO is our matchmaker, and she is an AI: matchmaking software with real people behind her who review every /vibe, every safety report and every /spot. Your /vibe is read by MO to make introductions. It is not sold and not used for ads. It is shared only with the companies that run /date for us, named under &ldquo;Where it lives&rdquo;.</p>
        <p><b>How MO gets better.</b> MO keeps a note of who was shown to whom and how far it went (a /hey, both saying yes, a date, a /second), and uses it only in aggregate to learn which parts of her matching actually work. It never changes who you&rsquo;re shown to or who you want; those are yours. It goes when you delete your account.</p>
        <p><b>MO&rsquo;s read.</b> MO writes you a short read of who you are, from your own answers, and rewrites it as your debriefs come in. It is shown only to you. Nobody else sees it unless you share the card yourself.</p>
        <p><b>Keeping it safe.</b> MO screens /hey notes, /missed notes and the first messages in each /chat for scams, money asks, threats and harassment, using AI and simple patterns. Anything serious is held until a person looks. People at /date can also read /hey notes and &ldquo;I noticed someone&rdquo; notes; they do not read your /chats unless one is held or reported. New /vibes get the same kind of check on photos and answers before a person approves them.</p>
        <p><b>Debriefs.</b> What you tell MO after a date is private. It is never shown to the other person.</p>
        <p><b>Reports.</b> If you report someone, people at /date see it. They don&rsquo;t.</p>
        <p><b>Your copy.</b> /me &rarr; Settings &rarr; Download my data gives you everything /date holds about you, in one file, any time.</p>
        <p><b>If /date changes hands.</b> If /date is ever sold or merged, your account moves with it under this same policy. You&rsquo;ll be told first, with the chance to delete everything before it does.</p>
        <p><b>Deleting.</b> /me &rarr; Settings &rarr; Leave /date deletes your /name, answers, photos, voice, /heys and /chats immediately. Reports other members filed about you are kept, detached from your /name, so MO can keep people safe. Or email hello@surfstung.com and a person does it for you.</p>
        <p><b>Email.</b> Every email from MO has a one-tap stop. Safety check-ins you asked for always come through.</p>
        <p><b>Where it lives.</b> Supabase (database and files, US) and Vercel (the site). Email is sent by Resend. When MO&rsquo;s AI is switched on, Anthropic runs it: it is sent your answers, your photos when a person is deciding on your /vibe, /hey and /missed notes, the first messages of each /chat, and what you say in the interview. If you talk to MO out loud, your browser&rsquo;s own speech service (Apple&rsquo;s or Google&rsquo;s) may process the audio to turn it into text.</p>
        <p><b>Age.</b> 18 and over. No exceptions.</p>
      </article>
    </main>
  )
}

import type { Metadata } from "next";
import { ArrowLeft, KeyRound, MapPin, Share2 } from "lucide-react";
import Link from "next/link";

/*
  A plain page for people (and search engines) who want to know what LooKey is before they open the map:
  three steps, how codes stay right, ranks, and the usual questions. Rendered on the server, in English.
*/

export const metadata: Metadata = {
  title: "How it works",
  description: "Find a toilet, see its door code, and pass on the codes you know. How LooKey keeps codes up to date, how ranks work, and answers to common questions.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  {
    icon: MapPin,
    title: "Find a toilet",
    body: "Open the map or Toilets near you. Every pin is a toilet with a door code. Green ones worked for someone lately. Filter for toilets that are free, open now, accessible or have baby changing.",
  },
  {
    icon: KeyRound,
    title: "Get the code",
    body: "Tap a toilet to see the code and how far it is. The code hides itself again after a moment, so people next to you can't read your screen.",
  },
  {
    icon: Share2,
    title: "Pass it on",
    body: "Did the code work? Say so with one tap. Know a code that isn't on the map? Tap the map where the toilet is and add it. It takes about ten seconds.",
  },
];

// The same steps as LEVEL_STEPS in lib/toilets (that module is for the browser only, so it is not imported here).
const LEVEL_STEPS = [0, 5, 25, 50, 100, 250];
const RANKS = ["Newcomer", "Regular", "Trusted", "Insider", "Local legend", "Legend"];

const FAQ = [
  { q: "Is LooKey free?", a: "Yes. No ads, no subscriptions and no tracking cookies. If you want to help pay for the server, there is an optional Ko-fi link on your profile." },
  { q: "Do I need an account?", a: "Not to look. Anyone can open the map and see every code. You only need a free account (Google or email) to add toilets, codes and votes, so every place has someone behind it." },
  { q: "How do you know a code is right?", a: "People who are at the toilet confirm whether the code worked. Votes only count when you are actually there. A code that stops working is flagged, and anyone on the spot can suggest the new one." },
  { q: "Which codes can I share?", a: "Only codes for toilet doors that customers or the public are meant to use. Never codes for homes, staff or security areas, or building entrances. Places that break this are removed." },
  { q: "Does it work offline?", a: "Yes. Once you have opened the map, the toilets and codes around you are saved on your phone, so you can find them without a signal." },
  { q: "Where does it work?", a: "Everywhere. LooKey started in Budapest, but you can add toilets anywhere in the world." },
  { q: "Is there an app?", a: "LooKey works in any browser, and you can add it to your home screen. An Android app is on its way to Google Play." },
];

export default function HowItWorksPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pt-[max(env(safe-area-inset-top),1rem)] pb-16">
      <div className="flex h-11 items-center">
        <Link href="/map" className="-ml-2 inline-flex h-11 items-center gap-1 rounded-full pr-3 pl-1.5 text-[0.9375rem] text-brand active:opacity-60">
          <ArrowLeft className="size-[1.125rem]" strokeWidth={2} aria-hidden /> Map
        </Link>
      </div>
      <h1 className="mt-1 px-1 text-[2rem] leading-tight font-bold tracking-tight">How LooKey works</h1>
      <p className="mt-2 px-1 text-[1rem] leading-snug text-haze">
        Plenty of toilets in cafés, restaurants, malls and stations are locked with a keypad, and the code is on a receipt you no longer have. LooKey is a map of those codes, shared by people who already got in.
      </p>

      <ol className="mt-6 flex flex-col gap-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className="flex gap-4 rounded-[22px] bg-fg/[0.055] p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
              <Icon className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-[1.0625rem] font-semibold">
                {i + 1}. {title}
              </span>
              <span className="mt-0.5 block text-[0.9375rem] leading-snug text-haze">{body}</span>
            </span>
          </li>
        ))}
      </ol>

      <section className="mt-10" aria-labelledby="ranks">
        <h2 id="ranks" className="px-1 text-[1.375rem] font-bold tracking-tight">
          Ranks and badges
        </h2>
        <p className="mt-2 px-1 text-[0.9375rem] leading-snug text-haze">Every time someone gets in with a code you shared, you move closer to the next rank. The ones who share the most show up on the Top sharers list.</p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {RANKS.map((rank, i) => (
            <li key={rank} className="rounded-[18px] bg-fg/[0.055] px-4 py-3">
              <span className="block text-[0.9375rem] font-semibold">{rank}</span>
              <span className="block text-[0.8125rem] text-haze">{LEVEL_STEPS[i] === 0 ? "Where everyone starts" : `${LEVEL_STEPS[i]} people got in`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="faq">
        <h2 id="faq" className="px-1 text-[1.375rem] font-bold tracking-tight">
          Questions
        </h2>
        <div className="mt-3 flex flex-col gap-2">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group rounded-[18px] bg-fg/[0.055] px-4 py-3 open:pb-4">
              <summary className="cursor-pointer list-none text-[1rem] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {q}
                  <span aria-hidden className="text-haze transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-2 text-[0.9375rem] leading-snug text-haze">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-col gap-2">
        <Link href="/map" className="inline-flex h-14 w-full items-center justify-center rounded-full bg-ink text-[1.0625rem] font-semibold text-night active:scale-[0.97]">
          Open the map
        </Link>
        <Link href="/login" className="inline-flex h-12 w-full items-center justify-center rounded-full text-[1rem] font-semibold text-haze active:opacity-70">
          Sign in or register
        </Link>
      </div>
      <p className="mt-6 px-1 text-center text-[0.8125rem] text-haze">
        <Link href="/terms" className="underline underline-offset-2">Terms of use</Link> · <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link> · <Link href="/imprint" className="underline underline-offset-2">Imprint</Link>
      </p>
    </main>
  );
}

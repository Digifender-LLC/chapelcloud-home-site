import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { OutputDemo } from "./OutputDemo";
import { ServiceOrderDemo } from "./ServiceOrderDemo";

const title = "Chapel Play — Worship presentation for Mac";
const description =
  "Explore Chapel Play for Mac. Try the worship presentation demo and see how free slide preparation, offline playback and optional church planning fit together.";
const image = "/play/dusk.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/software/play" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/software/play",
    title,
    description,
    images: [{ url: image, width: 1800, height: 1013, alt: "Chapel Play’s Dusk backdrop over the mountains" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const features = [
  {
    title: "Bring your existing songs",
    icon: "M4 5h7l2 3h7v12H4z M12 10v7m-3-3 3 3 3-3",
    text: "Import a Planning Center Services plan or pick individual arrangements in Chapel Editor. Fill gaps with authorized SongSelect text files, OpenLyrics, OpenSong or ChordPro. Review the repeats before Sunday.",
  },
  {
    title: "Find a reading on the spot",
    icon: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14",
    text: "Search a local Bible translation by reference or phrase. Check the page breaks and attribution privately before sending the passage to the room.",
  },
  {
    title: "Give musicians their own charts",
    icon: "M9 17V5l12-2v12M9 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 9l12-2",
    text: "Use one arrangement for projected lyrics and printable chord charts. Transpose a guitarist’s chart for a capo while the band keeps the same key. We’re also working toward a searchable offline library of public-domain hymns.",
  },
  {
    title: "Fill in the missing parts",
    icon: "M5 3v4m0 4v10M12 3v11m0 4v3m7-18v6m0 4v8M3 7h4v4H3zM10 14h4v4h-4zM17 9h4v4h-4z",
    text: "Add a piano part or a backing stem when a musician is away. We’re planning MIDI playback and separate audio channels for instruments, click and spoken cues. Your sound engineer can mix the room and keep the guide in the band’s monitors.",
  },
];

const questions = [
  {
    title: "Which outputs will Play support?",
    answer: "The Mac prototype can run full-screen, windowed and transparent Syphon outputs at the same time. The stage monitor is simulated for now. NDI and SDI are planned for later releases.",
  },
  {
    title: "Can our church use Play offline?",
    answer: "Yes. You can rehearse and present a saved service offline. We’re building a portable service file so you can transfer slides and media from Chapel Editor without a cloud account. Connected imports, automatic sync and iPad control need internet access.",
  },
  {
    title: "Will I need a subscription?",
    answer: "We plan to offer a perpetual license per presenting Mac. It covers all local features in the major version you buy. Future major upgrades are optional purchases. A ChapelCloud subscription will also include Play, with a substantial discount for churches that own licenses for every presenting Mac.",
  },
  {
    title: "Does every screen need a license?",
    answer: "Only the presenting Mac needs a license. One Mac can drive multiple outputs. The planned Chapel Link will also let paired devices such as Apple TVs receive their own views over the local network. For larger venues, Chapel Render is planned to handle a group of outputs on a second Mac.",
  },
  {
    title: "Who can control slides from an iPad?",
    answer: "Mobile apps are planned for ChapelCloud subscribers, including churches on the owner discount. The director will be able to grant an operator specific controls for one service and room. The booth Mac retains final control.",
  },
  {
    title: "Which Macs will it run on?",
    answer: "We’re targeting macOS 27 or later for the first release, with a 1920 × 1080 or larger operator display in the booth. New releases will target the latest stable macOS major version.",
  },
];

export default function PlayPage() {
  return (
    <>
      <section className="relative isolate bg-cloud px-4 pt-12 text-center sm:px-8 sm:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[65%] overflow-hidden bg-[#131e3c]">
          <div className="relative h-full max-h-[38rem]">
            <Image
              src="/play/dusk.webp"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover object-[34%_center] md:object-[center_84%]"
            />
            <div className="absolute inset-0 bg-linear-to-b from-[#0c1638]/60 via-[#1a1f43]/30 via-55% to-[#131e3c]" />
          </div>
        </div>
        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-witness-soft sm:text-sm">
          <span className="h-px w-8 bg-current opacity-70" />
          Coming to macOS
          <span className="h-px w-8 bg-current opacity-70" />
        </p>
        <h1 className="mt-6 font-display text-[clamp(3.25rem,9vw,7.25rem)] leading-none font-medium tracking-[-0.055em] text-white">
          Chapel Play
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-lg leading-snug text-balance text-white drop-shadow-md sm:text-2xl">
          Worship presentation for Mac. See the same service from the pews, the stage and a phone at home.
        </p>
        <OutputDemo />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="play-apps">
        <div className="border-t border-stone/60 pt-14 sm:pt-16">
          <h2 id="play-apps" className="font-display text-4xl font-medium tracking-tight text-presence-deep sm:text-5xl">
            Prepare anywhere. Present offline.
          </h2>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink-muted">
            Two native Mac apps keep preparation separate from the live service.
            Saving a change in Editor leaves the audience screen untouched until the operator takes it live.
          </p>
          <div className="mt-9 grid gap-9 md:grid-cols-2 md:gap-14">
            <div className="border-l-2 border-witness pl-5">
              <h3 className="font-display text-2xl font-semibold text-presence">Chapel Editor</h3>
              <p className="mt-2 text-lg leading-relaxed text-ink-muted">
                Free for everyone preparing the service. Set the words, backdrops and private notes.
                Place song credits separately for the room and broadcast. Give the last chorus a
                different ending without changing the first.
              </p>
            </div>
            <div className="border-l-2 border-witness pl-5">
              <h3 className="font-display text-2xl font-semibold text-presence">Chapel Play</h3>
              <p className="mt-2 text-lg leading-relaxed text-ink-muted">
                Rehearse privately on one screen. In Present, fix a typo or move an entire item
                for this service. Switch to Volunteer for large lyric tiles and a locked order.
                The live slide stays in place.
              </p>
            </div>
          </div>
          <p className="mt-10 rounded-xl bg-mist/80 px-6 py-5 text-lg leading-relaxed text-presence-deep">
            <strong>One license per presenting Mac.</strong> We plan to offer a perpetual
            license for the major version you buy, or include Play with ChapelCloud.
            Preparing on extra Macs and connecting more screens won’t add presenter seats.
          </p>
        </div>
      </section>

      <section className="bg-presence-deep px-5 py-16 text-white sm:px-8 sm:py-24" aria-labelledby="play-cloud">
        <div className="mx-auto grid max-w-[68rem] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-witness-soft uppercase">
              Planned with ChapelCloud
            </p>
            <h2 id="play-cloud" className="mt-4 font-display text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
              From the pastor’s MacBook to the booth.
            </h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-mist">
              <p>
                On Friday, the pastor drops a Keynote deck into Sunday’s plan in Chapel Editor.
                ChapelCloud delivers the reviewed slides and media automatically. The pastor
                sees when the sanctuary Mac has the complete service ready offline.
              </p>
              <p>
                If slide 12 changes after rehearsal, the operator can review the update
                while the rehearsed version stays ready to present.
              </p>
              <p>
                The technical director sets up a reusable order and assigns each person their part.
                The worship leader can swap songs while announcements stay between them.
                The pastor can replace the sermon without moving anything else.
                Try each role in the sample service to see what changes.
              </p>
            </div>
          </div>
          <ServiceOrderDemo />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="play-plans">
        <h2 id="play-plans" className="font-display text-4xl font-medium tracking-tight text-presence-deep sm:text-5xl">
          What we’re planning for worship teams
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-9 md:grid-cols-2">
          {features.map(({ title, icon, text }) => (
            <div key={title} className="flex gap-4 border-t border-stone/60 pt-6">
              <svg aria-hidden width="30" height="30" viewBox="0 0 24 24" className="shrink-0 text-witness-deep" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              <div>
                <h3 className="font-display text-2xl font-semibold text-presence">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-ink-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="play-details">
        <div className="mx-auto grid max-w-[68rem] gap-9 md:grid-cols-[2fr_3fr] md:gap-16">
          <div>
            <h2 id="play-details" className="font-display text-4xl font-medium tracking-tight text-presence-deep sm:text-5xl">
              Questions about Play
            </h2>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-ink-muted">
              Chapel Play is in development. Tell us about your screens, your band
              and the people who run your booth.
            </p>
            <a
              href={`mailto:${site.email}?subject=Chapel%20Play`}
              className="mt-5 inline-flex items-center gap-3 rounded-md bg-presence px-5 py-3 font-semibold text-white transition-colors hover:bg-presence-deep"
            >
              Ask about Play <span aria-hidden>→</span>
            </a>
          </div>
          <div className="divide-y divide-mist border-y border-mist">
            {questions.map(({ title, answer }) => (
              <details key={title} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold text-presence-deep hover:text-presence [&::-webkit-details-marker]:hidden">
                  {title}
                  <span aria-hidden className="text-2xl leading-none font-normal text-presence group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-ink-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

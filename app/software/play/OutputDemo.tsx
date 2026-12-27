"use client";

import { useEffect, useState } from "react";

const lyrics = [
  "Morning fills the room\nWe open every door",
  "There is room here\nThere is room for all",
  "Neighbors take their seats\nWe greet each one by name",
  "There is room here\nThere is room for all",
];

const scenes = [
  { name: "Music" },
  {
    name: "Presentation",
    title: "A place at the table",
    detail: "A series on hospitality",
    note: "Open with the story of the empty chair.",
  },
  {
    name: "Announcements",
    title: "Coffee after worship",
    detail: "Today in the fellowship hall",
    note: "Invite newcomers to stay.",
    online: { title: "Join us online", detail: "Next Sunday" },
  },
  {
    name: "Scripture",
    title: "Be still, and know\nthat I am God",
    detail: "Psalm 46:10 · KJV",
    note: "Leave a moment for reflection.",
  },
] as const;

type Scene = (typeof scenes)[number];
const views = ["Audience", "Stage", "Broadcast"] as const;
type View = (typeof views)[number];

const captions: Record<View, string> = {
  Audience: "The congregation sees a full-screen slide. Switch views to see what the band and viewers at home see at the same moment.",
  Stage: "Musicians see the current lyrics and what comes next. Speakers get private prompts that stay off the audience and broadcast feeds.",
  Broadcast: "Lyrics, sermon titles and Scripture appear over the camera feed in this simulated stream.",
};

function Slide({ scene, lyric }: { scene: Scene; lyric: string }) {
  if (scene.name === "Music") {
    return (
      <div
        className="flex size-full items-center justify-center bg-cover bg-center text-[6.3cqw] leading-tight font-semibold whitespace-pre-line"
        style={{ backgroundImage: "url('/play/dusk.webp')" }}
      >
        <span className="drop-shadow-md">{lyric}</span>
      </div>
    );
  }

  if (scene.name === "Announcements") {
    return (
      <div className="flex size-full flex-col items-center justify-center bg-[#ffdfaa] text-[#562d26]">
        <svg aria-hidden viewBox="0 0 48 42" className="mb-[2cqw] w-[13cqw]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <path d="M5 16h29v7a14.5 14.5 0 0 1-29 0Zm29 2h4a6 6 0 0 1 0 12h-6M4 38h33M13 11c-5-5 4-5 0-10m12 10c-5-5 4-5 0-10" />
        </svg>
        <span className="font-display text-[7.2cqw] leading-tight font-semibold">{scene.title}</span>
        <span className="text-[5cqw]">{scene.detail}</span>
      </div>
    );
  }

  const scripture = scene.name === "Scripture";
  return (
    <div className={`flex size-full flex-col items-center justify-center gap-[2cqw] ${scripture ? "bg-linear-to-br from-[#114c51] to-[#092a39]" : "bg-linear-to-tr from-[#35214c] to-[#924153]"}`}>
      <span className="h-px w-[12cqw] bg-witness-soft" />
      <span className="font-display text-[8cqw] leading-tight whitespace-pre-line">{scene.title}</span>
      <span className="text-[4.5cqw] font-semibold tracking-wide text-witness-soft">{scene.detail}</span>
    </div>
  );
}

function Broadcast({ scene, lyric }: { scene: Scene; lyric: string }) {
  return (
    <div className="absolute top-1/2 left-1/2 aspect-[1080/720] w-[112%] -translate-1/2 sm:w-full">
      {/* The opening in phone.svg runs from (166,180) to (914,540). */}
      <div className="@container absolute inset-x-[15%] inset-y-[24.5%]">
        {scene.name === "Announcements" ? (
          <div
            className="flex size-full flex-col items-center justify-center gap-[1cqw] bg-cover bg-center"
            style={{ backgroundImage: "linear-gradient(#101b3b66, #101b3baa), url('/play/dusk.webp')" }}
          >
            <svg aria-hidden viewBox="0 0 32 24" className="mb-[1cqw] w-[10cqw] text-witness-soft" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="16" cy="12" r="2.5" fill="currentColor" />
              <path d="M10 6a8 8 0 0 0 0 12m12-12a8 8 0 0 1 0 12M6 2a14 14 0 0 0 0 20M26 2a14 14 0 0 1 0 20" />
            </svg>
            <span className="font-display text-[8cqw] leading-tight font-semibold">{scene.online.title}</span>
            <span className="text-[5cqw]">{scene.online.detail}</span>
          </div>
        ) : (
          <div
            className="flex size-full items-end bg-cover bg-center"
            style={{ backgroundImage: scene.name === "Music" ? "url('/play/broadcast.svg')" : "url('/play/speaker.svg')" }}
          >
            {scene.name === "Music" ? (
              <span className="w-full bg-linear-to-t from-black/95 via-black/70 to-transparent pt-[7cqw] pb-[4.5cqw] text-[5.4cqw] leading-tight font-semibold whitespace-pre-line">
                {lyric}
              </span>
            ) : (
              <div className="w-full bg-linear-to-r from-[#0b142bee] via-[#0b142bdb] to-[#0b142b88] px-[9cqw] pt-[1.5cqw] pb-[4cqw] text-left">
                <div className="border-l-[.6cqw] border-witness-soft pl-[2cqw] leading-[1.4]">
                  <span className="block text-[4.9cqw] font-semibold">{scene.title}</span>
                  <span className="block text-[max(10px,3.6cqw)] text-witness-soft">{scene.detail}</span>
                </div>
              </div>
            )}
          </div>
        )}
        <span className="absolute top-[6%] right-[6%] flex items-center gap-[1cqw] rounded-[1cqw] bg-[#ce1533] px-[1.6cqw] py-[.7cqw] text-[max(10px,2.8cqw)] leading-none font-bold tracking-wider shadow-md">
          <span className="size-[1.4cqw] rounded-full bg-white" />LIVE
        </span>
      </div>
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: "url('/play/phone.svg')" }} />
    </div>
  );
}

export function OutputDemo() {
  const [view, setView] = useState<View>("Audience");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [line, setLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const scene = scenes[sceneIndex];
  const music = scene.name === "Music";
  const online = view === "Broadcast" && scene.name === "Announcements" ? scene.online : null;
  const lyric = lyrics[line];
  const current = music ? lyric : scene.title;
  const prompt = music ? lyrics[(line + 1) % lyrics.length] : scene.note;

  useEffect(() => {
    if (!music || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setLine((previous) => (previous + 1) % lyrics.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [music, paused]);

  function changeScene(direction: number) {
    setSceneIndex((previous) => (previous + direction + scenes.length) % scenes.length);
    setLine(0);
  }

  return (
    <figure className="mx-auto mt-7 max-w-5xl sm:mt-9">
      <div
        role="group"
        aria-label="Choose an output"
        className="inline-flex rounded-full border border-white/30 bg-[#121933]/85 p-1 text-white shadow-md"
      >
        {views.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === view}
            onClick={() => setView(item)}
            className="min-h-11 cursor-pointer rounded-full px-3 text-sm font-semibold transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-witness-soft aria-pressed:bg-white aria-pressed:text-presence-deep sm:px-7 sm:text-base"
          >
            {item}
          </button>
        ))}
      </div>
      <div className="relative mt-6 aspect-[720/510] overflow-hidden rounded-2xl bg-[#101531] text-white shadow-[0_22px_60px_-24px_rgba(11,21,38,0.6)] ring-1 ring-white/25 sm:aspect-[1080/510]">
        <div aria-hidden="true" className="absolute inset-0">
          {view === "Broadcast" ? (
            <Broadcast scene={scene} lyric={lyric} />
          ) : (
            <div
              className="@container absolute top-0 left-1/2 aspect-[1080/510] h-full -translate-x-1/2 bg-cover"
              style={{ backgroundImage: view === "Audience" ? "url('/play/sanctuary.svg')" : "url('/play/stage.svg')" }}
            >
              {view === "Audience" ? (
                <div className="@container absolute top-[13%] left-[24.5%] h-1/2 w-[51%]">
                  <Slide scene={scene} lyric={lyric} />
                </div>
              ) : (
                <div className="absolute top-[14%] left-[24%] flex h-[53%] w-[52%] flex-col justify-center gap-[2cqw] px-[1cqw] text-[3.2cqw] leading-tight font-semibold whitespace-pre-line">
                  <span>{current}</span>
                  <span className="text-[2.6cqw] text-teal-300">
                    <span className="mb-1 block text-[2cqw] tracking-widest uppercase">{music ? "Next" : "Speaker note"}</span>
                    {prompt}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
        {music && (
          <button
            type="button"
            className="absolute top-0 left-0 flex min-h-11 min-w-11 cursor-pointer items-center justify-center p-1 sm:top-3 sm:left-3"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Resume lyrics" : "Pause lyrics"}
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-black/70 ring-1 ring-white/50 hover:bg-black sm:size-10">
              <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-4">
                <path d={paused ? "M4 2l10 6-10 6Z" : "M3 2h3v12H3ZM10 2h3v12h-3Z"} />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div role="group" aria-label="Service scene" className="mt-7 flex items-center justify-center gap-2 sm:gap-5">
        <button
          type="button"
          aria-label="Previous scene"
          className="size-11 shrink-0 cursor-pointer rounded-full border border-stone bg-white text-xl text-presence hover:bg-mist"
          onClick={() => changeScene(-1)}
        >
          ←
        </button>
        <span aria-live="polite" className="w-28 text-sm font-semibold text-presence sm:w-36 sm:text-lg">
          {scene.name}
        </span>
        <button
          type="button"
          className="min-h-11 shrink-0 cursor-pointer rounded-full bg-presence px-3 text-sm font-semibold text-white hover:bg-presence-deep sm:px-5 sm:text-base"
          onClick={() => changeScene(1)}
        >
          Next scene <span aria-hidden>→</span>
        </button>
      </div>
      <figcaption className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-balance text-ink-muted">
        <span className="sr-only">
          {online ? `${online.title}. ${online.detail}` : `${current}. ${view === "Stage" ? prompt : music ? "" : scene.detail}`}
        </span>
        {online
          ? "Viewers at home get a full-screen invitation to next Sunday’s stream. The room keeps its own announcement."
          : captions[view]}
      </figcaption>
    </figure>
  );
}

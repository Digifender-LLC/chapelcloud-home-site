"use client";

import { useRef, useState, type PointerEvent } from "react";

const instructions = {
  "Worship leader": "Drag one song onto another to swap them. Announcements stay pinned.",
  Pastor: "Drag your sample Keynote file to the sermon slot. The rest of the order is locked.",
  "Technical director": "Move any item to a new position, including the announcement break.",
  Volunteer: "Follow the approved order. This role can present but cannot edit the plan.",
};

type Role = keyof typeof instructions;
type Item = { kind: "song" | "sermon" | "notice" | "other"; title: string };

const initialOrder: Item[] = [
  { kind: "other", title: "Welcome" },
  { kind: "song", title: "Open Doors" },
  { kind: "notice", title: "Announcements" },
  { kind: "song", title: "Morning Light" },
  { kind: "song", title: "Gathering" },
  { kind: "other", title: "Scripture reading" },
  { kind: "sermon", title: "Sermon" },
  { kind: "other", title: "Closing prayer" },
];

const deck = -1;
const sermonFile = "Hospitality.key";
type Drag = { from: number; over: number | null; x: number; y: number };

function Grip() {
  return (
    <svg aria-hidden width="18" height="20" viewBox="0 0 18 20" className="shrink-0" fill="currentColor">
      {[4, 10, 16].map((y) => (
        <g key={y}><circle cx="6" cy={y} r="1.6" /><circle cx="12" cy={y} r="1.6" /></g>
      ))}
    </svg>
  );
}

export function ServiceOrderDemo() {
  const [role, setRole] = useState<Role>("Worship leader");
  const [order, setOrder] = useState(initialOrder);
  const [selected, setSelected] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [message, setMessage] = useState("");
  const plan = useRef<HTMLOListElement>(null);
  const dragged = useRef(false);
  const press = useRef<{ id: number; x: number; y: number } | null>(null);
  const source = drag?.from ?? selected;
  const attached = order.some((item) => item.title === sermonFile);

  function canPick(index: number) {
    if (index === deck) return role === "Pastor" && !attached;
    if (!order[index]) return false;
    return role === "Technical director" || (role === "Worship leader" && order[index].kind === "song");
  }

  function canDrop(from: number, to: number) {
    if (!canPick(from) || !order[to] || from === to) return false;
    return from === deck ? order[to].kind === "sermon" : canPick(to);
  }

  function clearSelection() {
    press.current = null;
    setSelected(null);
    setDrag(null);
    setMessage("");
  }

  function place(from: number, to: number | null) {
    clearSelection();
    if (to === null || from === to) return;
    if (!canDrop(from, to)) {
      setMessage(from === deck ? "Choose the sermon slot for your slides." : "Choose another song slot.");
      return;
    }

    const updated = [...order];
    if (from === deck) {
      updated[to] = { kind: "sermon", title: sermonFile };
      setMessage("Sermon added. The rest of the service stayed in place.");
    } else if (role === "Worship leader") {
      [updated[from], updated[to]] = [order[to], order[from]];
      setMessage(`Swapped ${order[from].title} and ${order[to].title}.`);
    } else {
      updated.splice(from, 1);
      updated.splice(to, 0, order[from]);
      setMessage(`Moved ${order[from].title} to position ${to + 1}.`);
    }
    setOrder(updated);
  }

  function targetAt(event: PointerEvent) {
    const row = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-slot]");
    return row && plan.current?.contains(row) ? Number(row.dataset.slot) : null;
  }

  // Pointer capture keeps a drag active across the spaces between rows. Clicks,
  // taps and keyboard activation use the same permission checks as a drop.
  const controls = {
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      dragged.current = false;
      const index = Number(event.currentTarget.value);
      if (event.button !== 0 || !event.isPrimary || !canPick(index)) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      press.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    },
    onPointerMove(event: PointerEvent<HTMLButtonElement>) {
      const start = press.current;
      if (!start || start.id !== event.pointerId) return;
      const { clientX: x, clientY: y } = event;
      if (!dragged.current && Math.hypot(x - start.x, y - start.y) < 5) return;
      dragged.current = true;
      setSelected(null);
      setMessage("");
      setDrag({ from: Number(event.currentTarget.value), over: targetAt(event), x, y });
    },
    onPointerUp(event: PointerEvent<HTMLButtonElement>) {
      if (press.current?.id !== event.pointerId) return;
      press.current = null;
      if (dragged.current) place(Number(event.currentTarget.value), targetAt(event));
    },
    onPointerCancel: clearSelection,
    onClick(event: React.MouseEvent<HTMLButtonElement>) {
      // A completed drag can also generate a click on the captured button.
      if (event.detail && dragged.current) return;
      const index = Number(event.currentTarget.value);
      if (selected !== null) {
        place(selected, index);
      } else if (canPick(index)) {
        setSelected(index);
        setMessage(index === deck ? "Select the sermon slot." : `${order[index].title} selected. Choose a highlighted slot.`);
      }
    },
  };

  return (
    <figure
      className="min-w-0 rounded-2xl bg-white p-4 text-presence-deep shadow-xl sm:p-6"
      onKeyDown={(event) => { if (event.key === "Escape") clearSelection(); }}
    >
      <div className="flex items-center justify-between gap-3">
        <figcaption className="font-display text-2xl font-semibold">Sunday at 10 a.m.</figcaption>
        <button
          type="button"
          className="min-h-10 cursor-pointer text-sm font-semibold underline underline-offset-4"
          onClick={() => { clearSelection(); setOrder(initialOrder); setMessage("Original service restored."); }}
        >
          Reset
        </button>
      </div>
      <div role="group" aria-label="Try a service role" className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-mist p-1">
        {(Object.keys(instructions) as Role[]).map((name) => (
          <button
            type="button"
            key={name}
            aria-pressed={name === role}
            className="min-h-10 cursor-pointer rounded-lg px-1 py-1 text-sm font-semibold hover:bg-white/70 aria-pressed:bg-presence aria-pressed:text-white"
            onClick={() => { clearSelection(); setRole(name); }}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="my-4 text-base leading-snug text-ink-muted">{instructions[role]}</p>
      {role === "Pastor" && (
        <button
          type="button"
          value={deck}
          {...controls}
          disabled={attached}
          aria-pressed={source === deck}
          className="mb-3 flex min-h-12 w-full touch-none cursor-grab items-center gap-2 rounded-lg border border-dashed border-presence bg-cloud px-3 text-left font-semibold select-none aria-pressed:bg-presence aria-pressed:text-white disabled:cursor-default disabled:border-solid disabled:text-ink-muted"
        >
          {attached ? <span aria-hidden>✓</span> : <Grip />}
          {sermonFile}
          <span className="ml-auto text-sm font-normal">{attached ? "Added" : "Sample"}</span>
        </button>
      )}
      <ol ref={plan} aria-label="Sunday service order" className="space-y-1.5">
        {order.map((item, index) => {
          const movable = canPick(index);
          const target = source !== null && canDrop(source, index);
          const available = movable || (role === "Pastor" && item.kind === "sermon" && !attached);
          const pinned = item.kind === "notice" && !movable;
          const label = item.kind === "song" ? "Song" : item.kind === "sermon" ? (attached ? "Sermon" : "Deck needed") : pinned ? "Pinned" : "";
          return (
            <li key={index} data-slot={index}>
              <button
                type="button"
                value={index}
                {...controls}
                aria-pressed={source === index}
                disabled={!available}
                className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left select-none sm:px-3
                  ${movable ? "touch-none cursor-grab active:cursor-grabbing" : target ? "cursor-pointer" : ""}
                  ${source === index ? "bg-presence text-white" : target && drag?.over === index ? "bg-teal-100 ring-2 ring-teal-700" : target ? "bg-teal-50 ring-1 ring-teal-600" : pinned ? "bg-[#f8f1e2]" : available ? "bg-mist" : "bg-cloud text-ink-muted"}`}
              >
                {movable ? <Grip /> : (
                  <span aria-hidden className="w-[18px] shrink-0 text-center text-sm tabular-nums">{index + 1}</span>
                )}
                <span className="min-w-0 flex-1 font-semibold wrap-anywhere">{item.title}</span>
                <span className="text-sm">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p role="status" className="mt-3 min-h-10 text-sm leading-5 text-ink-muted">
        {message || (role === "Volunteer" || (role === "Pastor" && attached) ? "Switch roles to explore another assignment." : "You can also select an item, then select its destination.")}
      </p>
      {drag && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-lg bg-presence px-4 py-2 font-semibold text-white shadow-xl"
          style={{ left: drag.x, top: drag.y - 8 }}
        >
          {drag.from === deck ? sermonFile : order[drag.from].title}
        </div>
      )}
    </figure>
  );
}

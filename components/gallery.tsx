"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  /** Grid span and thumbnail frame classes for this item. */
  layout: { cell: string; frame: string };
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dialogRef.current?.close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-6">
        {items.map((item, i) => (
          <li key={item.src} className={`flex ${item.layout.cell}`}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group flex w-full flex-col gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
              aria-label={`Открыть крупно: ${item.title}`}
            >
              <span
                className={`relative block w-full overflow-hidden rounded-lg border border-line bg-surface transition-colors group-hover:border-line-strong ${item.layout.frame}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </span>
              <span className="block">
                <span className="block text-sm font-medium text-fg">{item.title}</span>
                <span className="mt-1 block text-sm text-subtle">{item.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if ((e.target as HTMLElement).dataset.backdrop !== undefined) close();
        }}
        aria-label={current?.title ?? "Просмотр изображения"}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-zinc-950/90 p-0 text-zinc-100"
      >
        {current && index !== null && (
          <div data-backdrop className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
            <div data-backdrop className="flex w-full max-w-[1280px] items-center justify-between gap-4">
              <p className="text-sm tabular-nums text-zinc-400">
                {index + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-200"
              >
                Закрыть
                <kbd className="font-sans text-zinc-500">Esc</kbd>
              </button>
            </div>

            <div data-backdrop className="flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-center">
              <Image
                key={current.src}
                src={current.src}
                alt={current.title}
                width={current.width}
                height={current.height}
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="h-auto max-h-full w-auto max-w-full rounded-md object-contain"
              />
            </div>

            <div data-backdrop className="flex w-full max-w-[1280px] items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-zinc-100">{current.title}</p>
                <p className="mt-0.5 text-sm text-zinc-400">{current.caption}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <NavButton label="Предыдущее изображение" onClick={() => step(-1)} direction="prev" />
                <NavButton label="Следующее изображение" onClick={() => step(1)} direction="next" />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function NavButton({
  label,
  onClick,
  direction,
}: {
  label: string;
  onClick: () => void;
  direction: "prev" | "next";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-200"
    >
      <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path
          d={direction === "prev" ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

type WebkitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function VideoPlayer({ src, label }: { src: string; label: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) void video.play();
    else video.pause();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      if (videoRef.current) setTime(videoRef.current.currentTime);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === wrapperRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // Metadata can load before hydration, in which case loadedmetadata has already fired.
  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 1) setDuration(video.duration);
  }, []);

  const seekTo = (clientX: number) => {
    const video = videoRef.current;
    const track = trackRef.current;
    if (!video || !track || !duration) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setTime(video.currentTime);
  };

  const seekBy = (delta: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = Math.min(duration, Math.max(0, video.currentTime + delta));
    setTime(video.currentTime);
  };

  const onTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    seekTo(e.clientX);
  };

  const onTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) seekTo(e.clientX);
  };

  const onTrackKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") seekBy(5);
    else if (e.key === "ArrowLeft") seekBy(-5);
    else return;
    e.preventDefault();
  };

  const toggleFullscreen = () => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current as WebkitVideo | null;
    if (!wrapper || !video) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (wrapper.requestFullscreen) void wrapper.requestFullscreen();
    else video.webkitEnterFullscreen?.();
  };

  const progress = duration ? (time / duration) * 100 : 0;
  const showCenter = !started || ended;

  return (
    <div
      ref={wrapperRef}
      className={`group relative isolate overflow-hidden bg-surface-2 ${
        fullscreen ? "flex items-center justify-center bg-zinc-950" : "aspect-[16/10] rounded-lg"
      }`}
    >
      <video
        ref={videoRef}
        src={`${src}#t=0.001`}
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onClick={toggle}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
          setEnded(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
        }}
        onSeeked={(e) => setTime(e.currentTarget.currentTime)}
        className={`block h-full w-full cursor-pointer ${fullscreen ? "object-contain" : "object-cover"}`}
      />

      {showCenter && (
        <button
          type="button"
          onClick={toggle}
          aria-label={ended ? "Смотреть ещё раз" : "Воспроизвести видео"}
          className="absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/85 text-zinc-50 transition-colors hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100"
        >
          {ended ? (
            <svg aria-hidden viewBox="0 0 20 20" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 10a6 6 0 1 0 1.76-4.24M4 4v3.5h3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg aria-hidden viewBox="0 0 20 20" className="ml-0.5 size-6" fill="currentColor">
              <path d="M6.5 4.6v10.8a.6.6 0 0 0 .9.52l8.6-5.4a.6.6 0 0 0 0-1.04l-8.6-5.4a.6.6 0 0 0-.9.52Z" />
            </svg>
          )}
        </button>
      )}

      {started && (
        <div
          className={`absolute inset-x-3 bottom-3 flex h-10 items-center gap-3 rounded-lg border border-white/10 bg-zinc-950/85 pr-2 pl-1 text-zinc-100 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
        >
          <ControlButton label={playing ? "Пауза" : "Воспроизвести"} onClick={toggle}>
            {playing ? (
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
                <rect x="4" y="3" width="2.75" height="10" rx="0.75" />
                <rect x="9.25" y="3" width="2.75" height="10" rx="0.75" />
              </svg>
            ) : (
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
                <path d="M5 3.4v9.2a.5.5 0 0 0 .76.43l7.3-4.6a.5.5 0 0 0 0-.86l-7.3-4.6A.5.5 0 0 0 5 3.4Z" />
              </svg>
            )}
          </ControlButton>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Перемотка"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${formatTime(time)} из ${formatTime(duration)}`}
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onKeyDown={onTrackKeyDown}
            className="group/track relative flex h-6 flex-1 cursor-pointer touch-none items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-100"
          >
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20 transition-[height] group-hover/track:h-1.5">
              <div className="absolute inset-y-0 left-0 bg-zinc-50" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <span className="shrink-0 text-xs text-zinc-300 tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>

          <ControlButton
            label={fullscreen ? "Выйти из полноэкранного режима" : "Во весь экран"}
            onClick={toggleFullscreen}
          >
            {fullscreen ? (
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10v3.5H6M13.5 10v3.5H10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </ControlButton>
        </div>
      )}
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-zinc-100 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-100"
    >
      {children}
    </button>
  );
}

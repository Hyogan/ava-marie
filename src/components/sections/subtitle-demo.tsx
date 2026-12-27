
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const DURATION = 16;

const segments = [
  { start: 0, end: 3.6, key: "line1" },
  { start: 3.6, end: 5.2, key: "line2" },
  { start: 5.2, end: 10.2, key: "line3" },
  { start: 10.2, end: 16, key: "line4" },
] as const;

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const wholeSeconds = Math.floor(seconds % 60);
  const milliseconds = Math.floor((seconds % 1) * 1000);

  return `${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")},${String(milliseconds).padStart(3, "0")}`;
}

export function SubtitleDemo() {
  const t = useTranslations("SubtitleDemo");

  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  const updateTime = useCallback((nextTime: number) => {
    const clamped = Math.max(0, Math.min(DURATION, nextTime));
    timeRef.current = clamped;
    setTime(clamped);
  }, []);

  const stop = useCallback(() => {
    setPlaying(false);
    lastFrameRef.current = null;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (timeRef.current >= DURATION) {
      updateTime(0);
    }

    setPlaying(true);
    lastFrameRef.current = null;
  }, [updateTime]);

  const togglePlayback = useCallback(() => {
    if (playing) {
      stop();
    } else {
      play();
    }
  }, [playing, play, stop]);

  useEffect(() => {
    if (!playing) return;

    const tick = (timestamp: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }

      const delta = (timestamp - lastFrameRef.current) / 1000;
      lastFrameRef.current = timestamp;

      const nextTime = timeRef.current + delta;

      if (nextTime >= DURATION) {
        updateTime(DURATION);
        stop();
        return;
      }

      updateTime(nextTime);
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [playing, stop, updateTime]);

  const activeSegment = segments.find(
    (segment) => time >= segment.start && time < segment.end,
  );

  const seek = (nextTime: number) => {
    updateTime(nextTime);
  };

  const progress = (time / DURATION) * 100;

  return (
    <section
      id="demo"
      className="overflow-hidden bg-[#110F1C] px-0 pt-4 pb-24 text-white md:pb-32"
    >
      <div className="mx-auto w-[calc(100%-36px)] max-w-[960px] md:w-[calc(100%-64px)]">
        <div className="mb-9">
          <span className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-[#FF4B58] uppercase">
            <span className="h-px w-8 bg-current" />
            {t("eyebrow")}
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-outfit)] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.03] font-bold tracking-[-0.06em]">
            {t("title")}
            <span className="text-[#FF4B58]">.</span>
          </h2>

          <p className="mt-4 max-w-[540px] text-base leading-relaxed text-[#A9A4C4] md:text-lg">
            {t("description")}
          </p>
        </div>

        <div className="overflow-hidden rounded-[24px] bg-[#0D0B18] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:rounded-[30px]">
          <div className="relative grid aspect-video place-items-center overflow-hidden bg-[radial-gradient(70%_90%_at_50%_40%,#2C2552,#0D0B18)]">
            {/* Animated waveform */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 flex h-[60%] items-center justify-center gap-[5px] opacity-50"
            >
              {Array.from({ length: 46 }, (_, index) => {
                const height =
                  14 + Math.abs(Math.sin(index * 1.7)) * 70;

                return (
                  <span
                    key={index}
                    className={`w-[5px] shrink-0 rounded-full bg-[#8B82D6] ${
                      playing ? "animate-[waveform_1s_ease-in-out_infinite_alternate]" : ""
                    }`}
                    style={{
                      height: `${Number(height).toFixed(3)}%`,
                      animationDelay: `${(index % 9) * 0.11}s`,
                    }}
                  />
                );
              })}
            </div>

            {/* Original English dialogue */}
            <div
              className={`absolute top-[8%] right-0 left-0 px-[8%] text-center text-sm text-[#B9B3E0] md:text-base ${
                playing || time > 0 ? "block" : "hidden"
              }`}
            >
              <span className="mr-2 font-bold text-[#FF4B58]">EN</span>
              {activeSegment
                ? t(`english.${activeSegment.key}`)
                : ""}
            </div>

            {/* French subtitle */}
            <div
              className={`absolute right-[8%] bottom-[14%] left-[8%] text-center font-[family-name:var(--font-outfit)] text-lg leading-snug font-semibold md:text-2xl ${
                playing || time > 0 ? "block" : "hidden"
              }`}
            >
              {activeSegment && (
                <span className="box-decoration-clone rounded-lg bg-black/75 px-3 py-1.5">
                  <span className="mr-2 text-xs font-bold tracking-wider text-[#FF4B58]">
                    FR
                  </span>
                  {t(`french.${activeSegment.key}`)}
                </span>
              )}
            </div>

            {/* Initial play button */}
            {!playing && time === 0 && (
              <button
                type="button"
                onClick={play}
                aria-label={t("play")}
                className="group relative z-10 grid size-[76px] place-items-center rounded-full bg-[#E5222F] text-white shadow-[0_0_0_0_rgba(255,75,88,0.5)] transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_0_16px_rgba(255,75,88,0.12)] md:size-[110px]"
              >
                <svg viewBox="0 0 24 24" className="ml-1 size-9 fill-current md:size-11">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            )}

            <div className="absolute right-4 bottom-4 left-4 text-center text-xs text-[#CFCaf0] md:text-sm">
              {t("playerLabel")}
            </div>
          </div>

          {/* Player controls */}
          <div className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-[#CFCaf0] md:gap-4 md:px-5">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={playing ? t("pause") : t("play")}
              className="grid size-9 shrink-0 place-items-center text-white transition-colors hover:text-[#FF4B58]"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" className="size-5 fill-current">
                  <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <input
              type="range"
              min={0}
              max={DURATION}
              step={0.01}
              value={time}
              onChange={(event) => seek(Number(event.target.value))}
              aria-label={t("seek")}
              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-[#FF4B58]"
              style={{
                background: `linear-gradient(to right, #FF4B58 ${progress}%, #352F5C ${progress}%)`,
              }}
            />

            <span className="shrink-0 font-mono text-[10px] tabular-nums md:text-xs">
              {formatTime(time)} / {formatTime(DURATION)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

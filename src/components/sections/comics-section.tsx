
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

const panels = [
  { en: "/images/comics/panel-01-en.jpg", fr: "/images/comics/panel-01-fr.jpg", ratio: "800 / 540" },
  { en: "/images/comics/panel-02-en.jpg", fr: "/images/comics/panel-02-fr.jpg", ratio: "800 / 691" },
  { en: "/images/comics/panel-03-en.jpg", fr: "/images/comics/panel-03-fr.jpg", ratio: "800 / 729" },
  { en: "/images/comics/panel-04-en.jpg", fr: "/images/comics/panel-04-fr.jpg", ratio: "800 / 668" },
  { en: "/images/comics/panel-05-en.jpg", fr: "/images/comics/panel-05-fr.jpg", ratio: "800 / 590" },
  { en: "/images/comics/panel-06-en.jpg", fr: "/images/comics/panel-06-fr.jpg", ratio: "800 / 856" },
  { en: "/images/comics/panel-07-en.jpg", fr: "/images/comics/panel-07-fr.jpg", ratio: "800 / 555" },
  { en: "/images/comics/panel-08-en.jpg", fr: "/images/comics/panel-08-fr.jpg", ratio: "800 / 592" },
  { en: "/images/comics/panel-09-en.jpg", fr: "/images/comics/panel-09-fr.jpg", ratio: "800 / 831" },
  { en: "/images/comics/panel-10-en.jpg", fr: "/images/comics/panel-10-fr.jpg", ratio: "800 / 602" },
  { en: "/images/comics/panel-11-en.jpg", fr: "/images/comics/panel-11-fr.jpg", ratio: "800 / 832" },
];

export default function ComicsSection() {
  const t = useTranslations("Comics");
  const [current, setCurrent] = useState(0);
  const [reveal, setReveal] = useState(50);
  const [dragging, setDragging] = useState(false);
  const compareRef = useRef<HTMLDivElement>(null);

  const panel = panels[current];

  function updateReveal(clientX: number) {
    const bounds = compareRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const percentage = ((clientX - bounds.left) / bounds.width) * 100;
    setReveal(Math.max(0, Math.min(100, percentage)));
  }

  function goToPanel(index: number) {
    setCurrent(index);
    setReveal(50);
  }

  return (
    <section id="comics" className="py-20 md:py-28">
      <div className="mx-4 overflow-hidden rounded-[32px] bg-[#0F0E14] px-5 py-16 text-white md:mx-6 md:rounded-[44px] md:px-10 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <header>
            <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              {t("eyebrow")}
              <br />
              <span className="italic text-[#FF4B58]">{t("title")}</span>
            </h2>

            <p className="mt-5 max-w-[40em] text-base leading-7 text-[#CFD0D8] md:text-lg">
              {t("description")}
            </p>
          </header>

          <div className="mx-auto mt-10 max-w-[860px]">
            <div
              ref={compareRef}
              className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-md bg-white"
              style={{ aspectRatio: panel.ratio }}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                setDragging(true);
                updateReveal(event.clientX);
              }}
              onPointerMove={(event) => {
                if (dragging) updateReveal(event.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              <Image
                src={panel.en}
                alt={t("englishAlt", { panel: current + 1 })}
                fill
                sizes="(max-width: 900px) 100vw, 860px"
                className="pointer-events-none object-fill"
                draggable={false}
              />

              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
              >
                <Image
                  src={panel.fr}
                  alt={t("frenchAlt", { panel: current + 1 })}
                  fill
                  sizes="(max-width: 900px) 100vw, 860px"
                  className="pointer-events-none object-fill"
                  draggable={false}
                />
              </div>

              <div
                className="pointer-events-none absolute bottom-0 top-0 z-10 w-[3px] bg-[#FF3B2F]"
                style={{ left: `${reveal}%` }}
              >
                <span className="absolute left-1/2 top-1/2 size-[34px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3B2F] shadow-[0_0_0_5px_rgba(255,59,47,0.3)]" />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 font-mono text-sm font-medium text-[#CFD0D8]">
              <span>{t("french")}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={reveal}
                aria-label={t("sliderLabel")}
                onChange={(event) => setReveal(Number(event.target.value))}
                className="h-7 min-w-0 flex-1 cursor-ew-resize accent-[#FF3B2F]"
              />
              <span>{t("english")}</span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 font-mono text-sm font-medium">
              <button
                type="button"
                onClick={() => goToPanel(Math.max(0, current - 1))}
                disabled={current === 0}
                className="rounded border border-white px-4 py-3 transition-opacity hover:bg-white hover:text-[#0F0E14] disabled:cursor-not-allowed disabled:opacity-35"
              >
                {t("previous")}
              </button>

              <span className="text-center text-[#CFD0D8]">
                {t("panelCount", {
                  current: current + 1,
                  total: panels.length,
                })}
              </span>

              <button
                type="button"
                onClick={() =>
                  goToPanel(Math.min(panels.length - 1, current + 1))
                }
                disabled={current === panels.length - 1}
                className="rounded border border-white px-4 py-3 transition-colors hover:bg-white hover:text-[#0F0E14] disabled:cursor-not-allowed disabled:opacity-35"
              >
                {t("next")}
              </button>
            </div>
          </div>

          <p className="mt-9 max-w-[44em] text-sm leading-6 text-[#B9BAC4]">
            {t("disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}

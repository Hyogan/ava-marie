
"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const roles = ["fuzu", "gotranscript", "ted", "elitetrans"] as const;

const stats = [
  { value: 700, key: "fuzu" },
  { value: 100, key: "goTranscript" },
  { value: 150, key: "eliteFrench" },
  { value: 35000, key: "words" },
  { value: 10, key: "ted" },
];

function AnimatedStat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    const start = performance.now();
    let frame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / 1500, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div ref={ref} className="rounded-[28px] bg-surface p-[30px] text-center shadow-card">
      <strong className="block font-heading text-5xl font-bold leading-none text-accent">
        {count.toLocaleString("en-US")}
      </strong>
      <span className="mt-3 block text-sm text-muted">
        {label}
      </span>
    </div>
  );
}

export default function ExperienceSection() {
  const t = useTranslations("Experience");

  return (
    <section id="experience" className="py-[100px]">
      
      <div className="mx-auto w-full max-w-285 px-6">
        <header className="mb-12 max-w-[640px]">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t("title")}
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-4 text-muted">
            {t("intro")}
          </p>
        </header>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[22px]">
          {/* Illustration */}
          <article className="grid place-items-center rounded-[28px] bg-surface p-[14px] shadow-card">
            <Image
              src="/images/experience-art.jpg"
              alt={t("illustrationAlt")}
              width={580}
              height={262}
              className="block h-auto w-full rounded-[20px]"
            />
          </article>

          {/* Featured role */}
          <article className="rounded-[28px] bg-ink p-[30px] text-[#F4F2FF] shadow-card">
            <span className="mb-4 inline-block rounded-full bg-accent px-[14px] py-[5px] text-sm font-bold text-white">
              {t("featured.period")}
            </span>

            <h3 className="mt-4 font-heading text-xl font-semibold leading-tight text-white">
              {t("featured.role")}
            </h3>

            <p className="mb-3 mt-1 text-[0.95rem] text-[#CFCaf0]">
              {t("featured.company")}
            </p>

            <p className="text-[0.97rem] leading-[1.65] text-[#CFCaf0]">
              {t("featured.description")}
            </p>
          </article>

          {/* Other roles */}
          {roles.map((role) => (
            <article
              key={role}
              className="rounded-[28px] bg-surface p-[30px] shadow-card"
            >
              <time className="mb-4 inline-block rounded-full bg-surface-accent px-[14px] py-[5px] text-sm font-bold text-accent">
                {t(`roles.${role}.period`)}
              </time>

              <h3 className="font-heading text-xl font-semibold leading-tight text-foreground">
                {t(`roles.${role}.role`)}
              </h3>

              <div className="my-1 mb-3 text-[0.95rem] text-muted">
                {t(`roles.${role}.company`)}
                {role === "fuzu" ? `, ${t("roles.fuzu.location")}` : ""}
              </div>

              <p className="text-[0.97rem] leading-[1.65] text-muted">
                {t(`roles.${role}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-[18px]">
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.key}
              value={stat.value}
              label={t(`stats.${stat.key}`)}
            />
          ))}
        </div>

        {/* Skills marquee */}
        <div className="experience-marquee-mask mt-[90px] overflow-hidden">
          <div className="experience-marquee flex w-max items-center gap-11 whitespace-nowrap font-heading text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold text-foreground">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-11">
                {[
                  "Translation",
                  "Subtitling",
                  "Transcription",
                  "Timecoding",
                  "Subtitle QA",
                  "Localization",
                ].map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-11">
                    {item}
                    <span className="text-[0.7em] text-accent">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

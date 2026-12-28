
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const stats = [
  { value: 700, suffix: "+", key: "fuzu" },
  { value: 100, suffix: "+", key: "goTranscript" },
  { value: 150, suffix: "+", key: "eliteFrench" },
  { value: 35000, suffix: "", key: "words" },
  { value: 10, suffix: "+", key: "ted" },
];

const experiences = [
  {
    id: "fuzu",
    period: "2025 – 2026",
    role: "French Transcriptionist & Reviewer",
    company: "Fuzu",
    location: "remote",
    description:
      "Transcribed and edited 700+ French audio files from scratch. Performed speaker diarization and ID, emotion tagging, review, ASR and formatting harmonization.",
  },
  {
    id: "gotranscript",
    period: "2026",
    role: "French Transcriber & Reviewer",
    company: "GoTranscript",
    location: "",
    description:
      "Delivered 100+ French (FR/CA) transcription and revision projects: full and clean verbatim transcripts, timestamping, formatting, proofreading and QA.",
  },
  {
    id: "ted",
    period: "2026",
    role: "Volunteer Subtitle Translator",
    company: "TED Translators",
    location: "",
    description:
      "Translated, synced and reviewed EN–FR subtitles for about 10 TED Talks, keeping dialogue natural and the localization accurate.",
  },
  {
    id: "elitetrans",
    period: "2024 – Present",
    role: "Linguistic Contractor",
    company: "EliteTrans Agency",
    location: "",
    description:
      "Transcribed 150+ French and 70+ English audio files and delivered a 35,000-word EN→FR translation project.",
  },
];

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1500;
    const start = performance.now();
    let frame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  return (
    <div
      ref={elementRef}
      className="rounded-2xl bg-card px-3 py-7 text-center"
    >
      <strong className="block text-4xl font-bold leading-none text-accent sm:text-5xl">
        {count.toLocaleString("en-US")}
        {suffix}
      </strong>
      <span className="mt-3 block text-sm text-muted">{label}</span>
    </div>
  );
}

export default function ExperienceSection() {
  const t = useTranslations("Experience");

  return (
    <section id="experience" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t("title")}
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            {t("intro")}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 min-[680px]:grid-cols-2">
          {/* Original illustration paired with the featured role */}
          <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-3xl bg-card p-3">
            <Image
              src="/images/experience-art.jpg"
              alt={t("illustrationAlt")}
              width={580}
              height={262}
              priority={false}
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          {/* Featured experience */}
          <article className="flex flex-col justify-center rounded-3xl bg-[#1C1830] p-7 text-white sm:p-9">
            <span className="w-fit rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white">
              {t("featured.period")}
            </span>

            <h3 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
              {t("featured.role")}
            </h3>

            <p className="mt-2 text-sm text-[#CFCaf0]">
              {t("featured.company")}
            </p>

            <p className="mt-5 text-[0.97rem] leading-7 text-[#CFCaf0]">
              {t("featured.description")}
            </p>
          </article>

          {/* Remaining experience cards */}
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="group rounded-3xl bg-card p-7 transition-colors duration-300 sm:p-9"
            >
              <span className="inline-flex rounded-full bg-soft-surface px-4 py-1.5 text-sm font-bold text-accent">
                {t(`roles.${experience.id}.period`)}
              </span>

              <h3 className="mt-5 text-xl font-bold leading-snug text-ink sm:text-2xl">
                {t(`roles.${experience.id}.role`)}
              </h3>

              <p className="mt-2 text-sm font-medium text-muted">
                {t(`roles.${experience.id}.company`)}
                {experience.location
                  ? `, ${t(`roles.${experience.id}.location`)}`
                  : ""}
              </p>

              <p className="mt-5 text-[0.97rem] leading-7 text-muted">
                {t(`roles.${experience.id}.description`)}
              </p>
            </article>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 gap-4 min-[680px]:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.key}
              value={stat.value}
              suffix={stat.suffix}
              label={t(`stats.${stat.key}`)}
            />
          ))}
        </div>

        {/* Moving skills strip */}
        <div
          aria-hidden="true"
          className="mt-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="experience-marquee flex w-max items-center gap-8 whitespace-nowrap text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8">
                {[
                  "Translation",
                  "Subtitling",
                  "Transcription",
                  "Timecoding",
                  "Subtitle QA",
                  "Localization",
                ].map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8">
                    {item}
                    <span className="text-accent">✦</span>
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

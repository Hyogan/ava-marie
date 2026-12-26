
import Image from "next/image";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("Hero");
  const tags = t.raw("tags") as string[];

  return (
    <section
      id="top"
      className="overflow-hidden bg-white pt-8 pb-9 text-[#2B2742] dark:bg-[#110F1C] dark:text-[#ECE9FA] lg:pt-14"
    >
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1140px] md:w-[calc(100%-64px)]">
        <div className="grid min-h-[590px] grid-cols-1 items-center gap-0 lg:grid-cols-[0.95fr_1.05fr] lg:gap-7">

          {/* Copy */}
          <div className="relative z-10 animate-[hero-enter_800ms_ease_both] py-8 lg:py-10">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F4F4F6] px-4 py-2.5 text-sm font-semibold text-[#2B2742] dark:bg-[#231D45] dark:text-[#ECE9FA]">
              <span className="size-2 rounded-full bg-[#36A56A] shadow-[0_0_0_4px_rgba(54,165,106,0.12)]" />
              {t("availability")}
            </div>

            <h1 className="mt-7 max-w-[720px] font-[family-name:var(--font-outfit)] text-[clamp(3.5rem,7.4vw,6.3rem)] leading-[0.99] font-bold tracking-[-0.065em]">
              {t("title")}
              <span className="text-[#E5222F] dark:text-[#FF4B58]">.</span>
            </h1>

            <p className="mt-6 max-w-[540px] text-base leading-[1.8] text-[#6A6684] md:text-lg dark:text-[#A9A4C4]">
              {t("description")}
            </p>

            <div className="mt-8 flex flex-col flex-wrap gap-3.5 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#E5222F] px-6 text-sm font-bold text-white shadow-[0_14px_32px_-13px_#E5222F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#c91b28] dark:bg-[#FF4B58] dark:hover:bg-[#e83b49]"
              >
                {t("primaryCta")}
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

              <a
                href="#demo"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#F4F4F6] px-6 text-sm font-bold text-[#2B2742] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FDECEE] dark:bg-[#231D45] dark:text-[#ECE9FA] dark:hover:bg-[#33182A]"
              >
                <span className="text-xs">▶</span>
                {t("secondaryCta")}
              </a>
            </div>

            <div
              className="mt-8 flex flex-wrap gap-2"
              aria-label={t("specialties")}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#6A6684]/20 px-3.5 py-2 text-xs font-medium text-[#6A6684] transition-colors duration-200 hover:border-[#E5222F]/40 hover:text-[#E5222F] dark:border-[#A9A4C4]/20 dark:text-[#A9A4C4] dark:hover:border-[#FF4B58]/50 dark:hover:text-[#FF4B58]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Portrait stage */}
          <div className="relative mx-auto min-h-[420px] w-full max-w-[560px] animate-[hero-enter_1s_120ms_ease_both] sm:min-h-[520px] lg:min-h-[620px]">

            {/* Background circle */}
            <div className="absolute bottom-0 left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_35%,#FDECEE,#F4F4F6_70%)] dark:bg-[radial-gradient(circle_at_50%_35%,#33182A,#231D45_70%)]" />

            {/* Geometric element */}
            <div className="absolute top-[12%] right-[6%] size-24 rotate-14 rounded-[28px] bg-[#1C1830] opacity-95 sm:size-36 dark:bg-[#33182A]" />

            {/* Portrait */}
            <div className="absolute bottom-0 left-1/2 z-[1] w-full -translate-x-1/2 overflow-hidden rounded-t-[36px] bg-white">
              <Image
                src="/images/ava-marie-portrait.jpg"
                alt={t("portraitAlt")}
                width={650}
                height={650}
                priority
                sizes="(max-width: 900px) 90vw, 520px"
                className="block h-auto w-full object-cover mix-blend-multiply [mask-image:linear-gradient(to_bottom,#000_90%,transparent)]"
              />
            </div>

            {/* Subtitle cue */}
            <div className="absolute right-0 bottom-10 z-[2] flex animate-[subtitle-float_5s_ease-in-out_infinite] flex-col gap-1.5 rounded-xl bg-[#1C1830] px-5 py-3.5 text-white shadow-xl sm:bottom-[70px]">
              <span className="text-[10px] tabular-nums text-[#C1BBD6]">
                00:00:07,200
              </span>
              <span className="font-[family-name:var(--font-outfit)] text-xl font-semibold">
                Bonjour !
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#6A6684]/20 pt-5 sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-3 text-xs text-[#6A6684] dark:text-[#A9A4C4]">
            <span className="h-px w-7 bg-[#E5222F] dark:bg-[#FF4B58]" />
            {t("scroll")}
          </span>

          <span className="text-xs text-[#6A6684] dark:text-[#A9A4C4]">
            {t("footerNote")}
          </span>
        </div>
      </div>
    </section>
  );
}

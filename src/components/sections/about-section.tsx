
import Image from "next/image";
import { useTranslations } from "next-intl";

function FeatureIcon({ type }: { type: "film" | "wave" | "check" }) {
  const paths = {
    film: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4" />
      </>
    ),
    wave: (
      <path d="M2 12h2l3-8 4 16 4-16 3 8h4" />
    ),
    check: (
      <>
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-7 text-[#E5222F] dark:text-[#FF4B58]"
    >
      {paths[type]}
    </svg>
  );
}

export function AboutSection() {
  const t = useTranslations("About");

  const highlights = [
    { icon: "film" as const, title: t("highlights.subtitlingTitle"), text: t("highlights.subtitlingText") },
    { icon: "wave" as const, title: t("highlights.transcriptionTitle"), text: t("highlights.transcriptionText") },
    { icon: "check" as const, title: t("highlights.qualityTitle"), text: t("highlights.qualityText") },
  ];

  const facts = [
    "languages",
    "location",
    "workingStyle",
    "content",
    "tools",
  ] as const;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 text-[#2B2742] dark:bg-[#110F1C] dark:text-[#ECE9FA] lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto grid w-[calc(100%-36px)] max-w-285 items-stretch gap-7 md:w-[calc(100%-64px)] lg:mt-40 lg:grid-cols-[1.7fr_1fr]">
        {/* Main introduction */}
        <article className="rounded-[28px] bg-[#F4F4F6] p-7 shadow-[0_18px_55px_rgba(28,24,48,0.06)] dark:bg-[#1B1830] md:p-10 lg:p-11">
          <h2 className="max-w-[680px] font-(family-name:--font-outfit) text-[clamp(2rem,3.4vw,2.7rem)] leading-[1.12] font-bold tracking-[-0.055em]">
            {t("title")}
            <span className="text-[#E5222F] dark:text-[#FF4B58]">.</span>
          </h2>

          <div className="mt-5 space-y-3 text-[15px] leading-[1.85] text-[#6A6684] dark:text-[#A9A4C4] md:text-base">
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>
            <p>{t("paragraph3")}</p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] bg-white p-4 dark:bg-[#231D45] md:p-4"
              >
                <FeatureIcon type={item.icon} />
                <h3 className="mt-3 font-[family-name:var(--font-outfit)] text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6A6684] dark:text-[#A9A4C4]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* Portrait and personal details */}
        <aside className="relative mt-48 overflow-visible rounded-[28px] bg-[#1C1830] px-7 pt-8 pb-9 text-[#F4F2FF] shadow-[0_20px_55px_rgba(17,15,28,0.15)] dark:bg-[#231D45] sm:mt-52 lg:mt-0 lg:px-9 lg:pt-9">
          <span className="absolute -top-5 left-5 z-20 -rotate-6 rounded-full bg-[#E5222F] px-4 py-2 font-[family-name:var(--font-outfit)] text-sm font-semibold text-white dark:bg-[#FF4B58] lg:-left-5">
            {t("greeting")}
          </span>

          <div className="pointer-events-none absolute -top-48 right-1/2 w-[78%] max-w-[340px] translate-x-1/2 sm:-top-52 lg:-top-48 lg:right-6 lg:translate-x-0">
            <Image
              src="/images/about-cut.webp"
              alt={t("portraitAlt")}
              width={600}
              height={650}
              sizes="(max-width: 900px) 70vw, 340px"
              className="h-auto w-full object-contain [mask-image:linear-gradient(to_bottom,#000_78%,transparent)]"
            />
          </div>

          <div className="relative z-10 mt-40 sm:mt-44 lg:mt-48">
            <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight">
              {t("atAGlance")}
            </h3>

            <ul className="mt-3 space-y-0">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-center gap-3 border-b border-white/10 py-3 text-sm leading-relaxed text-[#CFCaf0] last:border-b-0"
                >
                  <span className="size-2 shrink-0 rounded-full bg-[#FF4B58]" />
                  {t(`facts.${fact}`)}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

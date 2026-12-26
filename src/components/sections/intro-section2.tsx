
import { useTranslations } from "next-intl";

const metrics = [
  { value: "700+", key: "fuzu" },
  { value: "100+", key: "projects" },
  { value: "~10", key: "ted" },
  { value: "150+", key: "eliteTransFr" },
  { value: "70+", key: "eliteTransEn" },
];

export function IntroSection() {
  const t = useTranslations("Intro");

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F4F4F6] py-24 text-[#2B2742] dark:bg-[#1B1830] dark:text-[#ECE9FA] md:py-32"
    >
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1140px] md:w-[calc(100%-64px)]">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <span className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-[#E5222F] uppercase dark:text-[#FF4B58]">
              <span className="h-px w-8 bg-current" />
              {t("eyebrow")}
            </span>

            <h2 className="mt-7 max-w-[520px] font-[family-name:var(--font-outfit)] text-[clamp(2.7rem,5.2vw,4.8rem)] leading-[1.02] font-bold tracking-[-0.06em]">
              {t("title")}
              <span className="text-[#E5222F] dark:text-[#FF4B58]">.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:pb-2">
            <p className="max-w-[650px] text-lg leading-[1.85] text-[#6A6684] dark:text-[#A9A4C4] md:text-xl">
              {t("description")}
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#6A6684]/20 pt-6 sm:grid-cols-2">
              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#E5222F] uppercase dark:text-[#FF4B58]">
                  {t("languagesLabel")}
                </span>
                <p className="mt-2 font-[family-name:var(--font-outfit)] text-lg font-semibold">
                  {t("languages")}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#E5222F] uppercase dark:text-[#FF4B58]">
                  {t("approachLabel")}
                </span>
                <p className="mt-2 font-[family-name:var(--font-outfit)] text-lg font-semibold">
                  {t("approach")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-y border-[#6A6684]/25">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {metrics.map((metric, index) => (
              <div
                key={metric.key}
                className={`relative py-8 pr-4 ${
                  index % 2 === 0 ? "border-r border-[#6A6684]/20" : ""
                } ${
                  index < 3 ? "lg:border-r lg:border-[#6A6684]/20" : ""
                } ${
                  index >= 3 ? "lg:border-r lg:border-[#6A6684]/20" : ""
                } ${
                  index === 4 ? "lg:border-r-0" : ""
                } ${
                  index >= 2 ? "sm:border-r sm:border-[#6A6684]/20" : ""
                } ${
                  index === 2 ? "sm:border-r-0 lg:border-r lg:border-[#6A6684]/20" : ""
                }`}
              >
                <p className="font-[family-name:var(--font-outfit)] text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none font-bold tracking-[-0.065em]">
                  {metric.value}
                </p>
                <p className="mt-3 max-w-[150px] text-sm leading-relaxed text-[#6A6684] dark:text-[#A9A4C4]">
                  {t(`metrics.${metric.key}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

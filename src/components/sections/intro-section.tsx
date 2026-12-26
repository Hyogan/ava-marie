
import Image from "next/image";
import { useTranslations } from "next-intl";

const facts = [
  { value: "100+", key: "projects" },
  { value: "~10", key: "ted" },
  { value: "150+", key: "eliteTransFr" },
  { value: "70+", key: "eliteTransEn" },
];

export function IntroSection() {
  const t = useTranslations("Intro");

  return (
    <section className="bg-white py-20 text-[#2B2742] dark:bg-[#110F1C] dark:text-[#ECE9FA] md:py-28">
      <div className="mx-auto grid w-[calc(100%-36px)] max-w-[1140px] items-center gap-12 md:w-[calc(100%-64px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-[440px]">
          <Image
            src="/images/intro-image.jpg"
            alt={t("imageAlt")}
            width={900}
            height={650}
            sizes="(max-width: 1024px) 90vw, 440px"
            className="h-auto w-full rounded-[32px] object-cover"
          />
        </div>

        <div>
          <h2 className="max-w-[620px] font-[family-name:var(--font-outfit)] text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[1.04] font-bold tracking-[-0.055em]">
            {t("title")}
            <span className="text-[#E5222F] dark:text-[#FF4B58]">.</span>
          </h2>

          <p className="mt-5 max-w-155 text-base leading-[1.85] text-[#6A6684] dark:text-[#A9A4C4] md:text-lg">
            {t("description")}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {facts.map((fact) => (
              <div
                key={fact.key}
                className="rounded-[22px] bg-[#F4F4F6] p-5 transition-transform duration-300 hover:-translate-y-1 dark:bg-[#231D45]"
              >
                <strong className="block font-[family-name:var(--font-outfit)] text-4xl leading-none font-bold tracking-[-0.05em] text-[#E5222F] dark:text-[#FF4B58]">
                  {fact.value}
                </strong>
                <span className="mt-3 block text-sm leading-relaxed text-[#6A6684] dark:text-[#A9A4C4]">
                  {t(`metrics.${fact.key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

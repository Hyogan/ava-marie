
"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";

const services = [
  {
    id: "subtitling",
    image: "/images/services-w2.jpg",
    icon: "film",
    layout: "md:col-span-7",
  },
  {
    id: "localization",
    image: "/images/services-translation-localization.jpg",
    icon: "translate",
    layout: "md:col-span-5",
  },
  {
    id: "transcription",
    image: "/images/services-w8.jpg",
    icon: "wave",
    layout: "md:col-span-5",
  },
  {
    id: "qa",
    image: "/images/services-w1.jpg",
    icon: "check",
    layout: "md:col-span-7",
    reverse: true,
  },
] as const;

function ServiceIcon({ type }: { type: string }) {
  const common = {
    width: 38,
    height: 38,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "film":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4" />
        </svg>
      );
    case "translate":
      return (
        <svg {...common}>
          <path d="m5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2v3m7 16 5-11 5 11m-8-4h6" />
        </svg>
      );
    case "wave":
      return (
        <svg {...common}>
          <path d="M2 12h2l2-7 4 14 4-14 4 14 2-7h2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export function ServicesSection() {
  const t = useTranslations("Services");
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="scroll-mt-24 px-5 pt-20 pb-24 sm:px-8 lg:px-12 lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 max-w-2xl lg:mb-14">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-[#1C1830] dark:text-[#ECE9FA] sm:text-5xl">
            {t("title")}
            <span className="text-[#E5222F]">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#6A6684] dark:text-[#A9A4C4]">
            {t("description")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-[22px]">
          {services.map((service) => {
            const isOpen = openCard === service.id;
            const reverse = "reverse" in service && service.reverse;

            return (
              <article
                key={service.id}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenCard(isOpen ? null : service.id)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setOpenCard(isOpen ? null : service.id);
                  }
                }}
                className={`group relative flex min-h-[400px] cursor-pointer flex-col overflow-hidden rounded-[28px] bg-[#F4F4F6] shadow-[0_12px_40px_rgba(28,24,48,0.07)] outline-offset-4 transition-colors duration-300 hover:bg-[#FDECEE] focus-visible:outline-2 focus-visible:outline-[#E5222F] dark:bg-[#1B1830] dark:hover:bg-[#231D45] md:rounded-[34px] ${service.layout}`}
              >
                {/* Image */}
                <div
                  className={`relative h-[210px] w-full shrink-0 overflow-hidden md:absolute md:inset-y-0 md:h-auto md:w-1/2 ${
                    reverse
                      ? "md:right-0 md:left-auto md:[clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)]"
                      : "md:left-0 md:[clip-path:polygon(0_0,100%_0,76%_100%,0_100%)]"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.14]"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(229,34,47,0.6),rgba(28,24,48,0.6))] mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
                </div>

                {/* Text */}
                <div
                  className={`relative flex w-full flex-1 flex-col justify-center px-7 pt-5 pb-8 md:w-[52%] md:flex-none md:px-9 md:py-9 ${
                    reverse
                      ? "md:mr-auto md:ml-0 md:pr-10 md:pl-[34px]"
                      : "md:mr-0 md:ml-auto md:pl-10"
                  }`}
                >
                  <div className="mb-5 grid h-[62px] w-[62px] place-items-center rounded-[22px] bg-[#E5222F] text-white transition-all duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:rounded-full md:h-[78px] md:w-[78px]">
                    <ServiceIcon type={service.icon} />
                  </div>

                  <h3 className="font-heading text-[22px] leading-[1.2] font-semibold tracking-tight text-[#1C1830] dark:text-[#ECE9FA] sm:text-2xl">
                    {t(`${service.id}.title`)}
                  </h3>

                  <p className="mt-3 text-[15px] leading-6 text-[#6A6684] dark:text-[#A9A4C4]">
                    {t(`${service.id}.description`)}
                  </p>

                  {/* Expandable service list */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-within:grid-rows-[1fr] md:group-focus-within:opacity-100"
                    }`}
                  >
                    <ul className="overflow-hidden pt-0 text-[14px] leading-6 text-[#2B2742] dark:text-[#ECE9FA]">
                      <li className="h-3" />
                      {[0, 1, 2, 3].map((index) => (
                        <li key={index} className="py-[3px]">
                          <span className="mr-2.5 font-bold text-[#E5222F]">
                            ✓
                          </span>
                          {t(`${service.id}.items.${index}`)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="mt-4 text-xs font-medium tracking-wide text-[#E5222F] md:hidden">
                    {isOpen ? t("tapToClose") : t("tapToExplore")}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const steps = [
  { id: "listen", visual: "waveform" },
  { id: "translate", visual: "translation" },
  { id: "sync", visual: "timeline" },
  { id: "deliver", visual: "check" },
] as const;

function ProcessVisual({ type }: { type: string }) {
  if (type === "waveform") {
    return (
      <div
        className="flex h-[74px] items-center justify-center gap-[5px]"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
          <span
            key={bar}
            className="w-[6px] rounded-full bg-[#E5222F] animate-[waveform-bar_1s_ease-in-out_infinite_alternate]"
            style={{ animationDelay: `${[0, 0.2, 0.4, 0.1, 0.5, 0.3, 0.15][bar]}s` }}
          />
        ))}
      </div>
    );
  }

  if (type === "translation") {
    return (
      <div
        className="flex h-[74px] items-center justify-center font-heading text-[19px] font-semibold text-[#1C1830] dark:text-[#ECE9FA]"
        aria-label="Hello becomes Bonjour"
      >
        Hello →
        <span className="ml-2 inline-block overflow-hidden whitespace-nowrap border-r-2 border-[#E5222F] text-[#E5222F] animate-[translation-type_3.4s_steps(9)_infinite]">
          Bonjour !
        </span>
      </div>
    );
  }

  if (type === "timeline") {
    return (
      <div
        className="relative my-auto h-9 w-full overflow-visible rounded-[10px] bg-[#F4F4F6] dark:bg-[#231D45]"
        aria-hidden="true"
      >
        <span className="absolute top-2 left-[6%] h-5 w-[30%] rounded-md bg-[#D9D6E2] dark:bg-[#40385F]" />
        <span className="absolute top-2 left-[44%] h-5 w-[40%] rounded-md bg-[#D9D6E2] dark:bg-[#40385F]" />
        <span className="absolute top-[-6px] bottom-[-6px] left-0 w-[3px] rounded-full bg-[#E5222F] animate-[timeline-scan_3s_linear_infinite]" />
      </div>
    );
  }

  return (
    <svg
      className="h-[60px] w-[60px]"
      viewBox="0 0 60 60"
      fill="none"
      aria-label="Quality check completed"
      role="img"
    >
      <circle
        cx="30"
        cy="30"
        r="26"
        stroke="#18A957"
        strokeWidth="4"
        opacity=".25"
      />
      <path
        d="M17 31l9 9 17-19"
        stroke="#18A957"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="60"
        className="animate-[check-draw_2.4s_ease_infinite]"
      />
    </svg>
  );
}

export function ProcessSection() {
  const t = useTranslations("Process");
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="scroll-mt-24 bg-[#F4F4F6] px-5 py-20 dark:bg-[#1B1830] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-[#1C1830] dark:text-[#ECE9FA] sm:text-5xl">
            {t("title")}
            <span className="text-[#E5222F]">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#6A6684] dark:text-[#A9A4C4]">
            {t("description")}
          </p>
        </div>

        <div className={`relative grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-0 ${isVisible ? "process-active" : ""}`}>
          {/* Connecting track */}
          <div
            className="pointer-events-none absolute top-[21px] right-[12.5%] left-[12.5%] hidden h-[5px] overflow-hidden rounded-full bg-white dark:bg-[#33182A] md:block"
            aria-hidden="true"
          >
            <span className="process-track-fill block h-full w-full origin-left scale-x-0 rounded-full bg-[#E5222F]" />
            <span className="process-track-dot absolute top-[-6px] left-0 h-[17px] w-[17px] rounded-full bg-[#E5222F] shadow-[0_0_0_8px_rgba(229,34,47,0.2)]" />
          </div>

          {steps.map((step, index) => (
            <div
              key={step.id}
              className="process-step relative px-0 text-center md:px-[10px]"
              style={{ transitionDelay: `${index * 1.05}s` }}
            >
              {/* Number */}
              <div className="relative z-10 mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-white font-heading text-[18px] font-bold text-[#6A6684] shadow-sm transition-colors duration-500 dark:bg-[#33182A] dark:text-[#A9A4C4] md:mb-[22px]">
                {index + 1}
              </div>

              {/* Step card */}
              <div className="h-full rounded-[24px] bg-white px-6 py-7 shadow-[0_8px_30px_rgba(28,24,48,0.045)] dark:bg-[#110F1C] sm:px-7 md:rounded-[28px] md:px-6">
                <div className="mb-4 flex h-[74px] items-center justify-center">
                  <div className="w-full max-w-[190px]">
                    <ProcessVisual type={step.visual} />
                  </div>
                </div>

                <h3 className="font-heading text-xl font-semibold tracking-tight text-[#1C1830] dark:text-[#ECE9FA]">
                  {t(`${step.id}.title`)}
                </h3>

                <p className="mt-2 text-[15px] leading-[1.65] text-[#6A6684] dark:text-[#A9A4C4]">
                  {t(`${step.id}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

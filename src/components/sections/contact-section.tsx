
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const services = [
  "subtitling",
  "translation",
  "transcription",
  "subtitleQA",
  "comics",
] as const;

export default function ContactSection() {
  const t = useTranslations("Contact");
  const [selected, setSelected] = useState<string[]>([]);

  const toggleService = (service: string) => {
    setSelected((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  const selectedLabels = selected.map((service) =>
    t(`services.${service}`)
  );

  const subject = `Project enquiry${
    selectedLabels.length ? `: ${selectedLabels.join(", ")}` : ""
  }`;

  const body = `Hi Ava,

I’d like help with ${
    selectedLabels.length
      ? selectedLabels.join(", ").toLowerCase()
      : "a project"
  }.

Languages:
Deadline:

`;

  const mailto = `mailto:avamariegandhi14@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <section id="contact" className="pt-0">
      <div className="mx-auto w-full max-w-[1140px] px-6">
        <header className="mb-[52px] max-w-[640px]">
          <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold tracking-tight text-foreground">
            {t("title")}
            <span className="text-accent">.</span>
          </h2>
        </header>

        <div className="grid grid-cols-[1.2fr_1fr] gap-7 max-[860px]:grid-cols-1">
          {/* Project selection */}
          <div className="rounded-[28px] bg-surface p-[30px] shadow-card">
            <h3 className="font-heading text-2xl font-semibold text-foreground">
              {t("question")}
            </h3>

            <div className="my-[22px] mb-[26px] flex flex-wrap gap-[10px]">
              {services.map((service) => {
                const active = selected.includes(service);

                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service)}
                    className={[
                      "rounded-full px-[18px] py-[10px] text-[0.95rem] font-medium transition-colors duration-200",
                      active
                        ? "bg-accent text-white"
                        : "bg-surface-soft text-foreground hover:bg-surface-accent",
                    ].join(" ")}
                  >
                    {t(`services.${service}`)}
                  </button>
                );
              })}
            </div>

            <a
              href={mailto}
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-[14px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {t("button")}
            </a>
          </div>

          {/* Contact details */}
          <div className="grid gap-[22px] rounded-[28px] bg-ink p-[34px] text-[#F4F2FF] shadow-card">
            <div>
              <span className="mb-1 block text-[0.88rem] text-[#B9B3E0]">
                {t("emailLabel")}
              </span>
              <a
                href="mailto:avamariegandhi14@gmail.com"
                className="break-all font-heading text-[1.2rem] font-medium text-white underline decoration-accent underline-offset-[5px]"
              >
                avamariegandhi14@gmail.com
              </a>
            </div>

            <div>
              <span className="mb-1 block text-[0.88rem] text-[#B9B3E0]">
                {t("phoneLabel")}
              </span>
              <a
                href="tel:+237694868662"
                className="font-heading text-[1.2rem] font-medium text-white underline decoration-accent underline-offset-[5px]"
              >
                (+237) 694 868 662
              </a>
            </div>

            <div>
              <span className="mb-1 block text-[0.88rem] text-[#B9B3E0]">
                {t("locationLabel")}
              </span>
              <p className="font-heading text-[1.2rem] font-medium text-white">
                {t("location")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

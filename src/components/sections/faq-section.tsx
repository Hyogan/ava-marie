
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const questions = [
  "languages",
  "deliver",
  "review",
  "agencies",
  "comics",
  "start",
] as const;

export default function FaqSection() {
  const t = useTranslations("Faq");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="mt-25 pb-4 mx-auto w-full max-w-285 px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <header>
          <h2 className="font-heading text-[clamp(2rem,3.4vw,2.8rem)] font-bold tracking-tight text-foreground">
            {t("title")}
            <span className="text-accent">.</span>
          </h2>
        </header>

        <div className="border-t border-border">
          {questions.map((question, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={question}
                className="border-b border-border cursor-pointer"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${question}`}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex cursor-pointer w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-heading cursor-pointer text-lg font-semibold text-foreground sm:text-xl">
                    {t(`items.${question}.question`)}
                  </span>

                  <span
                    aria-hidden="true"
                    className={[
                      "flex size-8 shrink-0 items-center justify-center text-3xl font-light leading-none text-accent transition-transform duration-300",
                      isOpen ? "rotate-45" : "rotate-0",
                    ].join(" ")}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-answer-${question}`}
                  aria-hidden={!isOpen}
                  className={[
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[0.97rem] leading-[1.7] text-muted">
                      {t(`items.${question}.answer`)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

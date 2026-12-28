
import { useTranslations } from "next-intl";

const reasons = ["quality", "formats", "tools", "remote"] as const;

export default function WhyWorkSection() {
  const t = useTranslations("WhyWork");

  return (
    <section className="mt-20 mx-auto w-full max-w-285 px-6" id="why-work">
      <header className="mb-10">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {t("title")}
          <span className="text-accent">.</span>
        </h2>
      </header>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5 [counter-reset:w]">
        {reasons.map((reason) => (
          <article
            key={reason}
            className="rounded-[28px] bg-surface p-[30px] shadow-card [counter-increment:w]"
          >
            <div
              aria-hidden="true"
              className="mb-2 font-heading text-[2.6rem] font-bold leading-none text-muted"
            >
              <span className="[counter-increment:none]">
                {String(reasons.indexOf(reason) + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="font-heading text-xl font-semibold text-foreground">
              {t(`items.${reason}.title`)}
            </h3>

            <p className="mt-2 text-[0.96rem] text-muted">
              {t(`items.${reason}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

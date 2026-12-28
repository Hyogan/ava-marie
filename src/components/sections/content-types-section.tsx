
import { useTranslations } from "next-intl";

const contentTypes = [
  { id: "animation", shape: "rounded-[50%]" },
  { id: "education", shape: "rounded-[12px]" },
  {
    id: "film",
    shape: "[clip-path:polygon(50%_0,100%_100%,0_100%)]",
  },
  { id: "talks", shape: "rounded-[50%_0_50%_50%]" },
  {
    id: "audio",
    shape:
      "[clip-path:polygon(25%_0,75%_0,100%_50%,75%_100%,25%_100%,0_50%)]",
  },
  { id: "comics", shape: "rounded-[50%_50%_0_0]" },
] as const;

export default function ContentTypesSection() {
  const t = useTranslations("ContentTypes");

  return (
    <section className="mt-20 mx-auto w-full max-w-285 px-6" id="content-types">
      <header className="mb-13 max-w-160">
        <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold tracking-tight text-foreground">
          {t("title")}
          <span className="text-accent">.</span>
        </h2>

        <p className="mt-[14px] text-[1.1rem] text-muted">
          {t("intro")}
        </p>
      </header>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {contentTypes.map(({ id, shape }) => (
          <article
            key={id}
            className="rounded-[28px] bg-surface p-[30px] shadow-card"
          >
            <div
              aria-hidden="true"
              className={`size-11 shrink-0 bg-accent ${shape}`}
            />

            <h3 className="mb-2 mt-[14px] font-heading text-xl font-semibold leading-tight text-foreground">
              {t(`items.${id}.title`)}
            </h3>

            <p className="text-[0.96rem] leading-[1.6] text-muted">
              {t(`items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

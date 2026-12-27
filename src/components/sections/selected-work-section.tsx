import Image from "next/image";
import { useTranslations } from "next-intl";

type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

type Project = {
  title: string;
  description: string;
  tags: string[];
  images: ProjectImage[];
};

export default function SelectedWorkSection() {
  const t = useTranslations("SelectedWork");
  const projects = t.raw("projects") as Project[];

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <header className="mb-16 md:mb-20">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {t("title")}
            <span className="text-[#E5222F]">.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {t("intro")}
          </p>
        </header>

        <div className="space-y-24 md:space-y-28">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1;

            return (
              <article
                key={project.title}
                className={[
                  "grid items-start gap-8 md:gap-12",
                  "max-[900px]:grid-cols-1",
                  flipped
                    ? "grid-cols-[1.7fr_.75fr]"
                    : "grid-cols-[.75fr_1.7fr]",
                ].join(" ")}
              >
                <div
                  className={[
                    "top-8 self-start min-w-0 min-[901px]:sticky",
                    "max-[900px]:static max-[900px]:order-0",
                    flipped ? "order-2" : "order-1",
                  ].join(" ")}
                >
                  <h3 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-[2rem]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-7 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-(--muted)/20 bg-surface px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={[
                    "grid min-w-0 gap-9",
                    flipped ? "order-1" : "order-2",
                    "max-[900px]:order-none",
                  ].join(" ")}
                >
                  {project.images.map((image) => (
                    <figure key={image.src} className="m-0">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={1000}
                        height={600}
                        sizes="(max-width: 900px) 100vw, 70vw"
                        className="h-auto w-full rounded-[22px] bg-white shadow-lg"
                      />
                      <figcaption className="mt-3 text-center text-sm text-muted">
                        {image.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

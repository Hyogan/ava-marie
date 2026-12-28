
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const navigation = [
  { key: "services", href: "/#services" },
  { key: "work", href: "/#work" },
  { key: "comics", href: "/#comics" },
  { key: "experience", href: "/#experience" },
  { key: "contact", href: "/#contact" },
] as const;

export default function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="px-6 pb-11 pt-[60px] text-[0.92rem] text-muted">
      <div className="mx-auto w-full max-w-[1140px]">
        <div className="mb-[30px] font-heading text-[clamp(2.6rem,10vw,8rem)] font-bold leading-none tracking-[-0.04em] text-surface-soft">
          Ava Marie Gandhi.
        </div>

        <div className="flex flex-wrap justify-between gap-4">
          <p className="max-w-2xl">
            {t("copyright")}
          </p>

          <nav
            aria-label={t("navigationLabel")}
            className="flex flex-wrap gap-x-5 gap-y-3"
          >
            {navigation.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="transition-colors hover:text-accent"
              >
                {t(`links.${item.key}`)}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

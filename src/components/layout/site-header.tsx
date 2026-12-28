
"use client";

import { useEffect, useState } from "react";
import { useTheme, type Theme } from "@/components/theme-provider";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

type Locale = "en" | "fr";

const navigation = [
  { key: "services", href: "#services" },
  { key: "work", href: "#work" },
  { key: "comics", href: "#comics" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

const themes: Theme[] = ["system", "light", "dark"];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const t = useTranslations("Navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const closeMenu = () => setMenuOpen(false);

  const changeLocale = (next: Locale) => {
    router.replace(pathname, { locale: next });
    closeMenu();
  };

  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    setTheme(themes[(currentIndex + 1) % themes.length]);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95">
      <div className="relative mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">

        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Ava Marie Gandhi — Home"
          className="group relative z-10 flex shrink-0 flex-col justify-center"
        >
          <span className="font-heading text-[20px] font-semibold leading-none tracking-[-1px] text-foreground sm:text-[22px]">
            Ava Marie Gandhi<span className="text-accent">.</span>
          </span>
          <span className="mt-2 text-[9px] font-semibold uppercase tracking-[2px] text-muted">
            Audiovisual translator
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center border-x border-border px-5 xl:px-7 lg:flex"
        >
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative px-3 py-3 text-[12px] font-semibold text-muted transition-colors hover:text-foreground xl:px-4"
            >
              {t(item.key)}
              <span className="absolute bottom-0 left-3 right-3 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 xl:left-4 xl:right-4" />
              {index === 0 && (
                <span className="sr-only">First navigation link</span>
              )}
            </a>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <Availability label={t("availability")} />

          <div className="h-6 w-px bg-border" />

          <LocaleSwitch
            locale={locale}
            onChange={changeLocale}
          />

          <ThemeButton
            theme={theme}
            onClick={cycleTheme}
          />

          <a
            href="#contact"
            className="group flex items-center gap-3 bg-accent px-4 py-3 text-[11px] font-bold uppercase tracking-[0.7px] text-white transition-colors hover:bg-accent-hover"
          >
            {t("startProject")}
            <span className="text-base transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="relative z-10 flex items-center gap-3 lg:hidden">
          <LocaleSwitch locale={locale} onChange={changeLocale} />

          <ThemeButton theme={theme} onClick={cycleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center border border-foreground text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  menuOpen ? "top-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  menuOpen ? "bottom-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: positioned below the header, not fixed inside backdrop-filter */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`absolute left-0 right-0 top-full z-40 min-h-[calc(100dvh-78px)] overflow-y-auto border-t border-border bg-background transition-all duration-300 ease-out lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex min-h-[calc(100dvh-79px)] max-w-[760px] flex-col px-6 pb-8 pt-8 sm:px-10"
        >
          <div className="mb-10 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-accent">
              Explore
            </span>
            <span className="text-[11px] text-muted">
              {locale.toUpperCase()} · 2026
            </span>
          </div>

          <div className="flex-1">
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="group flex items-center justify-between border-b border-border py-5"
              >
                <span className="font-heading text-[clamp(2rem,9vw,3.6rem)] font-medium leading-none tracking-[-1.8px] text-foreground transition-colors group-hover:text-accent">
                  {t(item.key)}
                </span>

                <span className="flex items-center gap-5 text-muted">
                  <span className="text-[10px] tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent">
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between">
              <Availability label={t("availability")} />
              <span className="text-[11px] text-muted">
                Limbe, Cameroon
              </span>
            </div>

            <a
              href="#contact"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center justify-between bg-accent px-5 py-5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
            >
              {t("startProject")}
              <span className="text-xl">↗</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Availability({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-semibold text-muted">
      <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
      <span>{label}</span>
    </div>
  );
}

function LocaleSwitch({
  locale,
  onChange,
}: {
  locale: string;
  onChange: (locale: Locale) => void;
}) {
  return (
    <div
      aria-label="Language"
      className="flex items-center gap-1 text-[11px] font-bold"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={locale === "en"}
        className={`px-1.5 py-2 transition-colors ${
          locale === "en" ? "text-accent" : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
      <span className="h-3 w-px bg-border" />
      <button
        type="button"
        onClick={() => onChange("fr")}
        aria-pressed={locale === "fr"}
        className={`px-1.5 py-2 transition-colors ${
          locale === "fr" ? "text-accent" : "text-muted hover:text-foreground"
        }`}
      >
        FR
      </button>
    </div>
  );
}

function ThemeButton({
  theme,
  onClick,
}: {
  theme: Theme;
  onClick: () => void;
}) {
  const icon =
    theme === "system" ? "◐" : theme === "dark" ? "☾" : "☀";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Theme: ${theme}. Click to change theme.`}
      title={`Theme: ${theme}`}
      className="flex h-9 w-9 items-center justify-center border border-border text-base text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {icon}
    </button>
  );
}

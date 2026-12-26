
"use client";

import { useState } from "react";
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

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const t = useTranslations("Navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleLocaleChange = (nextLocale: Locale) => {
    router.replace(pathname, { locale: nextLocale });
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 flex-col leading-none"
          aria-label="Ava Marie Gandhi — Home"
        >
          <span className="font-heading text-[19px] font-semibold tracking-[-0.7px] text-ink">
            Ava Marie Gandhi<span className="text-accent">.</span>
          </span>
          <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[2px] text-muted">
            Audiovisual translator
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-accent"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-2 text-[11px] font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t("availability")}
          </div>

          <ThemeSelector theme={theme} setTheme={setTheme} />

          {/* Language selector */}
          <LocaleSelector
            locale={locale}
            onChange={handleLocaleChange}
          />

          <a
            href="#contact"
            className="rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
          >
            {t("startProject")}
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <LocaleSelector
            locale={locale}
            onChange={handleLocaleChange}
          />

          <ThemeSelector theme={theme} setTheme={setTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-surface-soft"
          >
            <span className="flex w-[17px] flex-col gap-[5px]">
              <span
                className={`h-[1.5px] w-full bg-current transition-transform duration-200 ${
                  menuOpen ? "translate-y-[3.25px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-full bg-current transition-transform duration-200 ${
                  menuOpen ? "-translate-y-[3.25px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="min-h-0">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 pb-6 pt-3 sm:px-8"
          >
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="flex items-center justify-between border-b border-border/70 py-3.5 text-[15px] font-medium text-foreground transition-colors hover:text-accent"
              >
                <span>{t(item.key)}</span>
                <span className="text-xs text-muted">
                  0{index + 1}
                </span>
              </a>
            ))}

            <div className="mt-5 flex items-center gap-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {t("availability")}
            </div>

            <a
              href="#contact"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="mt-5 flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {t("startProject")}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* Language selector */
function LocaleSelector({
  locale,
  onChange,
}: {
  locale: string;
  onChange: (locale: Locale) => void;
}) {
  return (
    <label className="flex items-center">
      <span className="sr-only">Language</span>
      <select
        aria-label="Select language"
        value={locale}
        onChange={(event) =>
          onChange(event.target.value as Locale)
        }
        className="cursor-pointer bg-transparent text-sm font-medium text-muted outline-none transition-colors hover:text-foreground"
      >
        <option value="en">EN</option>
        <option value="fr">FR</option>
      </select>
    </label>
  );
}

/* Theme selector */
function ThemeSelector({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="sr-only">Color theme</span>
      <span className="text-muted" aria-hidden="true">
        {theme === "system" ? "◐" : theme === "dark" ? "☾" : "☀"}
      </span>
      <select
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
        aria-label="Choose color theme"
        className="max-w-[88px] cursor-pointer bg-transparent text-[11px] font-medium text-muted outline-none transition-colors hover:text-foreground"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

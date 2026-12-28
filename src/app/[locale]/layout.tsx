import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { ThemeProvider } from "@/components/theme-provider";
import { routing } from "@/i18n/routing";
import "./../globals.css";
import Script from "next/script";
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

const themeScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem("ava-theme");
      const theme =
        savedTheme === "light" ||
        savedTheme === "dark" ||
        savedTheme === "system"
            ? savedTheme
            : "system";

      const systemDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      const resolvedTheme =
        theme === "system" ? (systemDark ? "dark" : "light") : theme;

      document.documentElement.classList.toggle(
        "dark",
        resolvedTheme === "dark"
      );

      document.documentElement.dataset.theme = resolvedTheme;
    } catch {}
  })();
`;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  // console.log("LocaleLayout locale:", locale);
 
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="min-h-screen flex flex-col font-sans">
        <NextIntlClientProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

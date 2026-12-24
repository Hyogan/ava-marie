import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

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

export const metadata: Metadata = {
  title: {
    default: "Ava Marie Gandhi | Audiovisual Translator",
    template: "%s | Ava Marie Gandhi",
  },
  description:
    "French–English audiovisual translator specialising in subtitling, transcription, translation and linguistic quality assurance.",
  keywords: [
    "Ava Marie Gandhi",
    "audiovisual translator",
    "French translator",
    "English to French translation",
    "subtitling",
    "transcription",
    "linguistic quality assurance",
  ],
  authors: [{ name: "Ava Marie Gandhi" }],
};

const themeScript = `
  (() => {
    try {
      const storedTheme = localStorage.getItem("ava-theme");
      const theme = ["light", "dark", "system"].includes(storedTheme)
        ? storedTheme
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
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="min-h-screen flex flex-col font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
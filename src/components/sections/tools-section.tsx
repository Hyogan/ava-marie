
import { useTranslations } from "next-intl";

const tools = [
  "subtitleEdit",
  "srt",
  "ted",
  "audio",
  "waveform",
  "asr",
  "mtpe",
  "french",
] as const;

export default function ToolsSection() {
  const t = useTranslations("Tools");

  return (
    <section className="mt-20 mx-auto w-full max-w-285 px-6" id="tools">
      <div className="grid grid-cols-2 items-center gap-7 rounded-[28px] bg-ink p-[50px] text-[#F4F2FF] shadow-card max-[860px]:grid-cols-1 max-[860px]:px-[26px] max-[860px]:py-[34px]">
        <div>
          <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold tracking-tight text-white">
            {t("title")}
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-[14px] text-[1.05rem] leading-relaxed text-[#CFCaf0]">
            {t("description")}
          </p>
        </div>

        <div className="flex flex-wrap gap-[10px]">
          {tools.map((tool) => (
            <span
              key={tool}
              className="inline-block rounded-full bg-white/[0.12] px-4 py-2 text-[0.92rem] font-medium text-white shadow-none"
            >
              {t(`items.${tool}`)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

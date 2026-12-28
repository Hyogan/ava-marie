
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function CtaBanner() {
  const t = useTranslations("CtaBanner");

  return (
    <div className="relative mt-20 mx-auto w-full max-w-285 grid grid-cols-[1.3fr_1fr] items-center overflow-visible rounded-[28px] bg-ink px-14 py-[60px] text-[#F4F2FF] shadow-card max-[800px]:grid-cols-1 max-[800px]:px-7 max-[800px]:pb-[150px] max-[800px]:pt-10">
      <div className="relative z-10 min-w-0">
        <h2 className="max-w-[680px] font-heading text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-white">
          {t("title")}
        </h2>

        <p className="mt-[14px] mb-7 text-[1.1rem] leading-relaxed text-[#CFCaf0]">
          {t("description")}
        </p>

        <a
          href="#contact"
          className="inline-block rounded-full bg-accent px-7 py-[15px] font-bold text-white shadow-[0_18px_36px_-14px_var(--accent)] transition-transform duration-300 hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {t("button")}
        </a>
      </div>

      <Image
        src="/images/cta-cut.webp"
        alt=""
        aria-hidden="true"
        width={400}
        height={400}
        className="absolute right-[30px] bottom-0 z-0 h-auto w-[300px] max-w-[40%] object-contain [mask-image:linear-gradient(#000_88%,transparent)] [-webkit-mask-image:linear-gradient(#000_88%,transparent)] max-[800px]:right-1/2 max-[800px]:w-[200px] max-[800px]:max-w-none max-[800px]:translate-x-1/2"
      />
    </div>
  );
}

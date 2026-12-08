import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import creditsData from "../../../public/images/credits.json";
import { PageHero } from "@/components/site/PageHero";

type Credit = {
  file: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  width: number;
  height: number;
};

export function CreditsView({ locale }: { locale: Locale }) {
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const credits = (creditsData as Credit[]).map((credit) => ({
    ...credit,
    author: /^[A-Za-z0-9 .,'&()\-]+$/.test(credit.author) ? credit.author : "Wikimedia Commons contributor",
    display: credit.file.replace(/\.(jpg|jpeg|png)$/i, ".webp"),
  }));

  return (
    <>
      <PageHero
        locale={locale}
        image="/images/ship-koper.webp"
        eyebrow={locale === "ar" ? "المصادر والتراخيص" : locale === "fr" ? "SOURCES ET LICENCES" : "SOURCES & LICENCES"}
        title={dict.credits.title}
        text={dict.credits.intro}
        breadcrumb={dict.credits.title}
        compact
      />

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-2">
            {credits.map((credit, index) => (
              <article
                key={credit.file}
                className="rounded-2xl border border-navy/8 bg-paper/50 p-5"
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(index % 2) * 60}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-latin text-[0.78rem] font-bold text-brand">{credit.display}</p>
                    <h2 className="mt-1 text-[0.9rem] font-bold leading-snug text-navy">
                      {credit.title.replace(/\.(jpg|jpeg|png)$/i, "")}
                    </h2>
                  </div>
                  <span className="shrink-0 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[0.66rem] font-bold text-[#0D7821]">
                    {credit.license}
                  </span>
                </div>
                <dl className="mt-3 space-y-1.5 text-[0.78rem] text-ink-soft">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-muted">{dict.credits.author}:</dt>
                    <dd>{credit.author}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-muted">{dict.credits.license}:</dt>
                    <dd>
                      <a
                        href={credit.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
                      >
                        {credit.license}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-muted">{dict.credits.source}:</dt>
                    <dd className="min-w-0 break-all">
                      <a
                        href={credit.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
                      >
                        Wikimedia Commons
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-navy/8 bg-paper p-5">
            <h2 className="text-[1rem] font-extrabold text-navy">
              {locale === "ar" ? "مواد الفيديو" : locale === "fr" ? "Matériel vidéo" : "Video material"}
            </h2>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">
              {locale === "ar"
                ? "ملفات الفيديو المعروضة في الموقع (الفيديو التعريفي، الشحن في الصين، المكتب في موريتانيا) هي مواد مقدمة من مؤسسة السفير للخدمات."
                : locale === "fr"
                  ? "Les fichiers vidéo présentés sur ce site (film officiel, expédition en Chine, bureau en Mauritanie) sont des documents fournis par SEVIR CARGO."
                  : "The video files shown on this website (official film, shipping in China, office in Mauritania) are materials provided by SEVIR CARGO."}
            </p>
          </div>

          <div className="mt-8">
            <Link href={localePath(locale, "/")} className="btn btn-outline">
              {dict.common.backHome}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

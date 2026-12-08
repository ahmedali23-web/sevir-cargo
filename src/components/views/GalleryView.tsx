import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Database, Locale } from "@/lib/types";
import { dictionary, localePath } from "@/lib/i18n";
import { t } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GalleryGrid } from "@/components/site/GalleryGrid";

export function GalleryView({ locale, db }: { locale: Locale; db: Database }) {
  const page = db.pages.gallery;
  const dict = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const items = db.gallery
    .filter((item) => item.published)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero
        locale={locale}
        image={page.hero.image}
        eyebrow={t(page.hero.eyebrow, locale)}
        title={t(page.hero.title, locale)}
        text={t(page.hero.text, locale)}
        breadcrumb={dict.nav.gallery}
        compact
      >
        <Link href={localePath(locale, "/contact")} className="btn btn-gold">
          {dict.common.inquire}
          <Arrow className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(page.intro.eyebrow, locale)}
            title={t(page.intro.title, locale)}
            text={t(page.intro.text, locale)}
            align="center"
          />
          <div className="mt-10">
            <GalleryGrid items={items} locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}

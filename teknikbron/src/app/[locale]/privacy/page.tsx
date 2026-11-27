import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/format";
import { PageHero } from "@/components/ui/PageHero";
import { Notice } from "@/components/ui/Notice";

const sectionKeys = ["controller", "data", "purpose", "retention", "cookies", "demo", "rights"] as const;
const LAST_UPDATED = "2026-11-27";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return pageMetadata({ locale, path: "/privacy", title: t("title"), description: t("lead") });
}

export default async function PrivacyPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "privacyPage" });

  return (
    <>
      <PageHero eyebrow={t("title")} title={t("title")} lead={t("lead")} />
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-sm text-muted">
              {t("updated")}: <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED, locale)}</time>
            </p>
            <nav aria-label={t("title")} className="mt-6 hidden lg:block">
              <ol className="space-y-2 text-sm">
                {sectionKeys.map((key, i) => (
                  <li key={key}>
                    <a href={`#${key}`} className="link-underline text-navy/75 hover:text-navy">
                      {i + 1}. {t(`sections.${key}.title`)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="lg:col-span-7 lg:col-start-5">
            <Notice>{t("draftNotice")}</Notice>
            <div className="mt-12 space-y-12">
              {sectionKeys.map((key, i) => (
                <section key={key} id={key} aria-labelledby={`${key}-title`} className="scroll-mt-28">
                  <h2 id={`${key}-title`} className="text-title font-extrabold text-navy">
                    <span className="mr-3 font-mono text-base text-mint-ink">{i + 1}.</span>
                    {t(`sections.${key}.title`)}
                  </h2>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-navy/85">{t(`sections.${key}.body`)}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { ArrowRight, Info } from "lucide-react";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FocusAreas } from "@/components/home/FocusAreas";
import { FormatsShowcase } from "@/components/home/FormatsShowcase";
import { images } from "@/content/images";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return pageMetadata({ locale, path: "/about", title: t("title"), description: t("lead") });
}

const valueKeys = ["openness", "quality", "inclusion", "independence"] as const;
const stepKeys = ["step1", "step2", "step3", "step4"] as const;

export default async function AboutPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const e = await getTranslations({ locale, namespace: "events" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const cr = await getTranslations({ locale, namespace: "credits" });
  const credits = [...new Map(Object.values(images).map((img) => [img.credit.url, img.credit])).values()];

  return (
    <>
      <PageHero eyebrow={nav("about")} title={t("title")} lead={t("lead")} />

      {/* Mission */}
      <section aria-labelledby="mission-title" className="py-24 md:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading id="mission-title" eyebrow={t("missionEyebrow")} title={t("missionTitle")} stacked />
            <p className="mt-8 text-lead text-navy/85">{t("missionBody1")}</p>
            <p className="mt-5 leading-relaxed text-muted">{t("missionBody2")}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy lg:mt-8">
              <SiteImage name="team" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-white py-24 md:py-32">
        <div className="container-site">
          <Reveal>
            <SectionHeading id="values-title" eyebrow={t("valuesEyebrow")} title={t("valuesTitle")} />
          </Reveal>
          <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {valueKeys.map((key, i) => (
              <li key={key} className="bg-white p-8 md:p-10">
                <Reveal delay={i * 0.06}>
                  <span aria-hidden className="font-mono text-sm text-mint-ink">0{i + 1}</span>
                  <h3 className="mt-8 text-2xl font-extrabold text-navy">{t(`values.${key}.title`)}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{t(`values.${key}.body`)}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FormatsShowcase />

      <FocusAreas />

      {/* Status */}
      <section aria-labelledby="status-title" className="on-dark bg-navy py-24 text-white md:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading id="status-title" tone="dark" eyebrow={t("statusEyebrow")} title={t("statusTitle")} stacked />
            <p className="mt-8 text-lead text-white/75">{t("statusBody")}</p>
            <div className="mt-10">
              <ButtonLink href="/contact" variant="mint">
                {nav("contact")} <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <ol className="border-t border-line-dark">
              {stepKeys.map((key, i) => (
                <li key={key} className="flex items-start gap-5 border-b border-line-dark py-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/60 font-mono text-sm text-gold">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-lg font-semibold">{t(`statusSteps.${key}`)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
              <Info aria-hidden className="h-4 w-4 text-gold" /> {e("pageNotice")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Photo credits */}
      <section id="photo-credits" aria-labelledby="credits-title" className="py-16 md:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <h2 id="credits-title" className="text-xl font-extrabold text-navy lg:col-span-3">{cr("title")}</h2>
          <div className="lg:col-span-9">
            <p className="max-w-3xl leading-relaxed text-muted">{cr("body")}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {credits.map((c) => (
                <li key={c.url}>
                  <a href={c.url} rel="noopener" className="text-navy/80 underline decoration-line underline-offset-4 hover:text-navy">
                    {cr("by", { name: c.name })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

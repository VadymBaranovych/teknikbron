import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Notice } from "@/components/ui/Notice";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { ContactForm } from "@/components/forms/ContactForm";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({ locale, path: "/contact", title: t("pageTitle"), description: t("pageLead") });
}

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "contact" });
  const d = await getTranslations({ locale, namespace: "demo" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const rows = [
    { label: t("email"), value: site.contact.email },
    { label: t("press"), value: site.contact.pressEmail },
    { label: t("phone"), value: site.contact.phone },
    { label: t("location"), value: site.contact.location[locale] },
    { label: t("address"), value: site.contact.address[locale] },
    { label: t("registration"), value: site.contact.orgNumber[locale] },
  ];

  return (
    <>
      <PageHero eyebrow={nav("contact")} title={t("pageTitle")} lead={t("pageLead")} />
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-title font-extrabold text-navy">{t("details")}</h2>
              <DemoBadge>{d("badge")}</DemoBadge>
            </div>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {rows.map((row) => (
                <div key={row.label} className="py-5">
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="mt-1 font-semibold text-navy">{row.value}</dd>
                </div>
              ))}
            </dl>
            <Notice className="mt-6">{t("detailsNotice")}</Notice>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="text-title font-extrabold text-navy">{t("formTitle")}</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

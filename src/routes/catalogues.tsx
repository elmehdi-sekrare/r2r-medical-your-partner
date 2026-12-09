import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Download, ShieldCheck, Sparkles } from "lucide-react";
import { CATALOGS, type Catalog } from "@/data/catalogs";
import { CatalogCard } from "@/components/CatalogCard";
import { CatalogPreviewModal } from "@/components/CatalogPreviewModal";
import { canonical, seoMeta, SITE_URL } from "@/lib/seo";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/catalogues")({
  head: () => ({
    meta: seoMeta({
      title: "Catalogues R2R Medical — Téléchargez nos catalogues produits",
      description:
        "Consultez et téléchargez les catalogues R2R Medical : catalogue général 2026, consommables, désinfection. PDF haute définition, devis WhatsApp instantané.",
      path: "/catalogues",
    }),
    links: canonical("/catalogues"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": CATALOGS.map((c) => ({
            "@type": "DigitalDocument",
            name: c.title,
            description: c.subtitle,
            url: `${SITE_URL}${c.file}`,
            inLanguage: "fr",
            datePublished: c.year,
            publisher: { "@type": "Organization", name: "R2R Medical" },
          })),
        }),
      },
    ],
  }),
  component: CataloguesPage,
});

function CataloguesPage() {
  const [preview, setPreview] = useState<Catalog | null>(null);
  const { t } = useI18n();

  return (
    <div className="bg-background">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_top,oklch(0.95_0.04_245),transparent_60%)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <BookOpen className="h-3.5 w-3.5" /> {t("libraryKicker")}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {t("catHeroTitleA")} <span className="gradient-accent-text">{t("catHeroTitleB")}</span>
            </h1>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              {t("catHeroCopy")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Download className="h-4 w-4 text-primary" /> {t("catChipFree")}</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> {t("catChipISO")}</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> {t("catChipQuote")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOGS.map((c) => (
            <CatalogCard key={c.slug} catalog={c} onPreview={setPreview} />
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {t("catCTAQ")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            {t("catCTACopy")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/devis"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5"
            >
              {t("catCTABtn1")}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              {t("catCTABtn2")}
            </a>
          </div>
        </div>
      </section>

      <CatalogPreviewModal catalog={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
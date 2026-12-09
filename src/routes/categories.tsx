import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CATEGORIES, SPECIALTIES, getCategoriesBySpecialty } from "@/data/products";
import { getIcon } from "@/lib/icon-map";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
  head: () => ({
    meta: [
      { title: `Catégories — R2R Medical | ${SPECIALTIES.length} spécialités, ${CATEGORIES.length} catégories` },
      { name: "description", content: `Explorez ${CATEGORIES.length} catégories d'équipements médicaux organisées par ${SPECIALTIES.length} spécialités cliniques.` },
    ],
  }),
});

function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Explorer</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
          <span className="gradient-accent-text">{SPECIALTIES.length} spécialités</span>, {CATEGORIES.length} catégories
        </h1>
        <p className="mt-4 text-muted-foreground">
          Un catalogue structuré par spécialité clinique pour trouver rapidement le bon équipement.
        </p>
      </div>

      <div className="space-y-12">
        {SPECIALTIES.map((spec, idx) => {
          const SpecIcon = getIcon(spec.icon);
          const cats = getCategoriesBySpecialty(spec.slug);
          if (cats.length === 0) return null;
          return (
            <motion.section
              key={spec.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "60px" }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.2) }}
              className="rounded-3xl border border-border bg-card p-5 md:p-8 shadow-soft"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft">
                    <SpecIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight">{spec.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground max-w-2xl">{spec.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary">{spec.count} produits</span>
                      <span>{cats.length} catégorie{cats.length > 1 ? "s" : ""}</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/catalogue"
                  search={{ specialty: spec.slug }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-soft hover:shadow-elevated transition-shadow"
                >
                  Voir tout <ArrowRight className="rtl-flip h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cats.map((c) => {
                  const Icon = getIcon(c.icon);
                  return (
                    <Link
                      key={c.slug}
                      to="/categorie/$slug"
                      params={{ slug: c.slug }}
                      className="group flex items-center gap-3 rounded-2xl border border-transparent bg-surface p-3 transition-colors hover:border-primary/30 hover:bg-primary-soft/40"
                    >
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold leading-tight group-hover:text-primary">{c.name}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{c.count} produit{c.count > 1 ? "s" : ""}</p>
                      </div>
                      <ChevronRight className="rtl-flip h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  );
                })}
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}

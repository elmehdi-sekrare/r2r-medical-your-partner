import { Download, Eye, MessageCircle, FileText } from "lucide-react";
import { motion } from "framer-motion";
import type { Catalog } from "@/data/catalogs";
import { Button } from "@/components/ui/button";
import { buildWhatsAppMessageUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function CatalogCard({
  catalog,
  onPreview,
  className,
}: {
  catalog: Catalog;
  onPreview: (c: Catalog) => void;
  className?: string;
}) {
  const whatsappHref = buildWhatsAppMessageUrl(
    `Bonjour R2R Medical, je suis intéressé(e) par votre "${catalog.title}". Pourriez-vous me transmettre un devis ?`,
  );

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-elevated",
        catalog.highlight && "ring-2 ring-primary/30",
        className,
      )}
    >
      {catalog.highlight && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-elevated">
          ★ Recommandé
        </span>
      )}

      <button
        type="button"
        onClick={() => onPreview(catalog)}
        aria-label={`Aperçu ${catalog.title}`}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-muted"
      >
        <img
          src={catalog.cover}
          alt={`Couverture ${catalog.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center p-4 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-foreground shadow-elevated">
            <Eye className="h-4 w-4" /> Aperçu
          </span>
        </div>
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
          <FileText className="h-3 w-3" /> {catalog.badge}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Édition {catalog.year}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold leading-tight">{catalog.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{catalog.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>{catalog.pages} pages</span>
          <span className="text-border">•</span>
          <span>{catalog.sizeLabel}</span>
          <span className="text-border">•</span>
          <span>{catalog.language}</span>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <div className="flex gap-2">
            <Button onClick={() => onPreview(catalog)} className="flex-1" size="sm">
              <Eye className="h-4 w-4" /> Aperçu
            </Button>
            <Button asChild variant="outline" size="sm" className="flex-1">
              <a href={catalog.file} download aria-label={`Télécharger ${catalog.title}`}>
                <Download className="h-4 w-4" /> Télécharger
              </a>
            </Button>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Devis WhatsApp sur ce catalogue
          </a>
        </div>
      </div>
    </motion.article>
  );
}
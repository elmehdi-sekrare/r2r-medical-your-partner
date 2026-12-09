import { Download, X, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import type { Catalog } from "@/data/catalogs";
import { Button } from "@/components/ui/button";

export function CatalogPreviewModal({
  catalog,
  onClose,
}: {
  catalog: Catalog | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!catalog) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [catalog, onClose]);

  if (!catalog) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Aperçu ${catalog.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 shadow-soft">
        <div className="min-w-0">
          <p className="truncate font-display text-base font-bold">{catalog.title}</p>
          <p className="text-xs text-muted-foreground">
            {catalog.pages} pages · {catalog.sizeLabel} · {catalog.language}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline">
            <a href={catalog.file} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" /> Ouvrir
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={catalog.file} download>
              <Download className="h-4 w-4" /> Télécharger
            </a>
          </Button>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card hover:bg-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      <iframe
        title={catalog.title}
        src={`${catalog.file}#view=FitH`}
        className="flex-1 w-full bg-muted"
      />
    </div>
  );
}
import desinfectantsCover from "@/assets/catalogs/desinfectants-2024.jpg";
import generalCover from "@/assets/catalogs/general-2026.jpg";
import consommablesCover from "@/assets/catalogs/consommables.jpg";

export type Catalog = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  badge: string;
  pages: number;
  sizeLabel: string;
  language: string;
  file: string;
  cover: string;
  highlight?: boolean;
};

export const CATALOGS: Catalog[] = [
  {
    slug: "general-2026",
    title: "Catalogue Général 2026",
    subtitle: "L'intégralité de notre offre médicale & chirurgicale",
    year: "2026",
    badge: "Édition principale",
    pages: 739,
    sizeLabel: "94 MB",
    language: "Français",
    file: "/catalogs/catalogue-general-2026.pdf",
    cover: generalCover,
    highlight: true,
  },
  {
    slug: "consommables",
    title: "Liste Produits Consommables",
    subtitle: "Référence rapide pour vos commandes récurrentes",
    year: "2025",
    badge: "Consommables",
    pages: 10,
    sizeLabel: "320 KB",
    language: "Français",
    file: "/catalogs/liste-produits-consommables.pdf",
    cover: consommablesCover,
  },
  {
    slug: "desinfectants-2024",
    title: "Catalogue Désinfectants 2024",
    subtitle: "Gamme hygiène & désinfection professionnelle",
    year: "2024",
    badge: "Désinfection",
    pages: 20,
    sizeLabel: "16 MB",
    language: "Français",
    file: "/catalogs/catalogue-desinfectants-2024.pdf",
    cover: desinfectantsCover,
  },
];

export function getCatalog(slug: string) {
  return CATALOGS.find((c) => c.slug === slug);
}
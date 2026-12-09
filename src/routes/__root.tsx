import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/Navbar";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useQuickView } from "@/lib/quick-view";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AIAssistant } from "@/components/AIAssistant";
import { BackToTop } from "@/components/BackToTop";
import { CookieConsent } from "@/components/CookieConsent";
import { ReassuranceStrip } from "@/components/ReassuranceStrip";
import { SocialProofTicker } from "@/components/SocialProofTicker";
import { TopLoadingBar } from "@/components/TopLoadingBar";
import { RouteLoadingSplash } from "@/components/RouteLoadingSplash";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { ExitIntentModal } from "@/components/ExitIntentModal";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/lib/i18n";
import { DEFAULT_OG_IMAGE, SITE_URL, canonical, seoMeta } from "@/lib/seo";
import { COMPANY_EMAIL, COMPANY_POSTAL_ADDRESS, INSTAGRAM_URL } from "@/lib/contact";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { DEVELOPER } from "@/lib/developer";
import { BuiltByBadge } from "@/components/BuiltByBadge";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seoMeta({
        title: "R2R Medical | Équipements Médicaux Professionnels au Maroc",
        description:
          "Fournisseur d'équipements médicaux au Maroc : oxygénothérapie, diagnostic, orthopédie, instruments chirurgicaux, devis WhatsApp et livraison nationale.",
      }),
      {
        name: "keywords",
        content:
          "équipement médical Maroc, matériel médical Maroc, fournisseur médical Maroc, oxygénothérapie, fauteuil roulant Maroc, stéthoscope Maroc, tensiomètre Maroc",
      },
      { name: "author", content: "R2R Medical" },
      { name: "creator", content: `${DEVELOPER.name} (${DEVELOPER.email})` },
      { name: "theme-color", content: "#006c70" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      ...canonical("/"),
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "author", href: "/humans.txt" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          name: "R2R Medical",
          url: SITE_URL,
          image: DEFAULT_OG_IMAGE,
          telephone: `+${WHATSAPP_NUMBER}`,
          email: COMPANY_EMAIL,
          address: { "@type": "PostalAddress", ...COMPANY_POSTAL_ADDRESS },
          sameAs: [INSTAGRAM_URL],
          description: "Fournisseur d'équipements médicaux professionnels au Maroc",
          areaServed: { "@type": "Country", name: "Morocco" },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const quickView = useQuickView();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const dashboardRoute = pathname === "/home" || pathname === "/worker-dashboard";

  if (dashboardRoute) {
    return (
      <I18nProvider>
        <Outlet />
      </I18nProvider>
    );
  }

  return (
    <I18nProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-elevated"
      >
        Aller au contenu principal
      </a>
      <div className="min-h-screen flex flex-col">
        <TopLoadingBar />
        <RouteLoadingSplash />
        <Navbar />
        <main id="main-content" className="flex-1 pt-16">
          <Outlet />
        </main>
        <ReassuranceStrip />
        <Footer />
        <WhatsAppFloat />
        <BuiltByBadge />
        <AIAssistant />
        <SocialProofTicker />
        <BackToTop />
        <CookieConsent />
        <ExitIntentModal />
        <KeyboardShortcuts />
        <QuickViewModal product={quickView.product} open={quickView.open} onClose={quickView.close} />
        <Toaster position="bottom-right" richColors />
      </div>
    </I18nProvider>
  );
}

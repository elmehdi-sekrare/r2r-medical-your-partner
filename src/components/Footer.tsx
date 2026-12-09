import { Link } from "@tanstack/react-router";
import { Clock, FileText, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Newsletter } from "@/components/Newsletter";
import { BrandLockup } from "@/components/Brand";
import { CATEGORIES } from "@/data/products";
import { useI18n } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, openWhatsApp } from "@/lib/whatsapp";
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_EMAIL_HREF, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/contact";
import { DEVELOPER, DEVELOPER_EMAIL_HREF } from "@/lib/developer";
import { MLogo } from "@/components/BuiltByBadge";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-16 sm:mt-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
          {/* Brand + pitch + CTA */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLockup compact />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("footerCopy")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                onClick={() => openWhatsApp()}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground shadow-soft"
              >
                <MessageCircle className="h-4 w-4" /> {t("orderWhatsapp")}
              </button>
              <Link
                to="/devis"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold hover:text-primary"
              >
                <FileText className="h-4 w-4" /> {t("quoteRequest")}
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400 text-white shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-muted-foreground hover:text-primary"
              >
                @{INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
              {t("navigation")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: "/", label: t("navHome") },
                { to: "/catalogue", label: t("navCatalog") },
                { to: "/categories", label: t("navCategories") },
                { to: "/catalogues", label: t("navCatalogs") },
                { to: "/a-propos", label: t("navAbout") },
                { to: "/contact", label: t("navContact") },
              ].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-muted-foreground hover:text-primary transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
              {t("categories")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/categorie/$slug"
                    params={{ slug: c.slug }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
              {t("contact")}
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="leading-relaxed text-muted-foreground">{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="text-muted-foreground hover:text-primary"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href={COMPANY_EMAIL_HREF} className="break-all text-muted-foreground hover:text-primary">
                  {COMPANY_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">{t("openingHours")}</span>
              </li>
            </ul>
            <div className="mt-6">
              <Newsletter />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} R2R Medical. {t("rights")}</p>
          <p>{t("madeIn")} · {t("nationalDelivery")}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <MLogo className="h-3.5 w-3.5 shrink-0 text-foreground" />
          <span>{t("builtBy")}</span>
          <a
            href={DEVELOPER.linkedin}
            target="_blank"
            rel="noopener"
            className="font-semibold text-foreground hover:text-primary"
          >
            {DEVELOPER.name}
          </a>
          <span aria-hidden="true">·</span>
          <a href={DEVELOPER_EMAIL_HREF} className="hover:text-primary" dir="ltr">
            {DEVELOPER.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Check, Phone, Send, Building2, Headphones, ShieldCheck, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQ";
import { useState } from "react";
import { buildWhatsAppMessageUrl, openWhatsApp, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_EMAIL_HREF } from "@/lib/contact";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — R2R Medical | Devis WhatsApp instantané" },
      { name: "description", content: "Contactez R2R Medical au Maroc. Devis WhatsApp instantané, support 7j/7." },
    ],
  }),
});

function ContactPage() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    product: "",
    quantity: "",
    message: "",
  });

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submitLead = () => {
    const message = [
      "Bonjour R2R Medical, je souhaite être contacté pour une demande de devis.",
      "",
      `Nom : ${form.name}`,
      `Téléphone : ${form.phone}`,
      `Ville : ${form.city}`,
      `Produit recherché : ${form.product}`,
      `Quantité : ${form.quantity || "À confirmer"}`,
      `Message : ${form.message || "À confirmer"}`,
    ].join("\n");

    window.open(buildWhatsAppMessageUrl(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,oklch(0.93_0.06_255),transparent_55%),radial-gradient(ellipse_at_80%_80%,oklch(0.88_0.1_240),transparent_50%)]" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary"
            >
              <Headphones className="h-4 w-4" /> {t("contactPill")}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 font-display text-4xl md:text-6xl font-bold tracking-tight"
            >
              {t("contactHeroA")}{" "}
              <span className="gradient-accent-text">{t("contactHeroB")}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto"
            >
              {t("contactHeroCopy")}
            </motion.p>
          </div>

          {/* Contact methods strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto"
          >
            {[
              { icon: MessageCircle, label: "WhatsApp", sub: t("replyMinutes"), color: "bg-whatsapp text-whatsapp-foreground", action: () => openWhatsApp() },
              { icon: Phone, label: WHATSAPP_DISPLAY, sub: t("openingHours"), color: "bg-primary text-primary-foreground" },
              { icon: MapPin, label: "El Oulfa, Casablanca", sub: t("deliveryNational"), color: "bg-secondary text-secondary-foreground" },
            ].map((item, i) => (
              <motion.button
                key={item.label}
                onClick={item.action}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`flex items-center gap-4 rounded-2xl ${item.color} p-5 shadow-soft text-left transition-shadow hover:shadow-elevated`}
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/20">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display font-bold">{item.label}</p>
                  <p className="text-xs opacity-80">{item.sub}</p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-2 text-primary"><MapPin className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-wider">{t("cardAddress")}</span></div>
            <p className="mt-2 text-sm leading-relaxed text-foreground">{COMPANY_ADDRESS}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-2 text-primary"><Mail className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-wider">{t("cardEmail")}</span></div>
            <a href={COMPANY_EMAIL_HREF} className="mt-2 block break-all text-sm font-semibold text-foreground hover:text-primary">{COMPANY_EMAIL}</a>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-2 text-primary"><Clock className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-wider">{t("cardHours")}</span></div>
            <p className="mt-2 text-sm text-foreground">{t("openingHours")}</p>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-10">
          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden p-10 rounded-[2rem] gradient-primary text-primary-foreground shadow-hero"
          >
            <div className="absolute inset-0 grid-pattern opacity-15" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider backdrop-blur">
                <MessageCircle className="h-4 w-4" /> {t("waCanalRecommended")}
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold">WhatsApp</h2>
              <p className="mt-4 text-lg opacity-90 leading-relaxed">
                {t("waContactCopy")}
              </p>
              <button
                onClick={() => openWhatsApp()}
                className="mt-8 inline-flex items-center gap-2 h-14 px-8 rounded-full bg-whatsapp text-whatsapp-foreground font-bold text-lg shadow-elevated transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" /> {t("waWriteNow")}
              </button>
              <p className="mt-4 text-sm opacity-80">{WHATSAPP_DISPLAY}</p>

              <div className="mt-10 grid grid-cols-3 gap-4">
                {[
                  { icon: Clock, label: t("waBadgeFast"), sub: "< 5 min" },
                  { icon: ShieldCheck, label: t("waBadgeFree"), sub: t("waBadgeFreeSub") },
                  { icon: Building2, label: t("waBadgePro"), sub: t("waBadgeProSub") },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur text-center">
                    <item.icon className="h-5 w-5 mx-auto opacity-80" />
                    <p className="mt-2 text-xs font-bold">{item.label}</p>
                    <p className="text-[10px] opacity-70">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2rem] bg-card border border-border shadow-hero"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold">{t("formGuidedTitle")}</h2>
                <p className="text-sm text-muted-foreground">{t("formGuidedSub")}</p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 p-8 rounded-2xl bg-success/10 border border-success/30 text-center"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/20">
                  <Check className="h-8 w-8 text-success" />
                </div>
                <p className="mt-4 font-display text-xl font-bold">{t("formSuccess")}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t("formSuccessSub")}</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
                >
                  {t("formNew")}
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); submitLead(); }}
                className="mt-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label={t("formName")} required value={form.name} onChange={(v) => update("name", v)} />
                  <InputField label={t("formPhone")} type="tel" required value={form.phone} onChange={(v) => update("phone", v)} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label={t("formCity")} required value={form.city} onChange={(v) => update("city", v)} />
                  <InputField label={t("formQuantity")} value={form.quantity} onChange={(v) => update("quantity", v)} />
                </div>
                <InputField label={t("formProduct")} required value={form.product} onChange={(v) => update("product", v)} placeholder={t("formProductPlaceholder")} />
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("formMessage")}</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className="mt-1.5 w-full px-4 py-3 rounded-xl bg-muted border border-transparent focus:border-primary outline-none text-sm resize-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-14 rounded-xl gradient-primary text-primary-foreground font-bold text-lg shadow-soft hover:shadow-elevated transition-shadow"
                >
                  <Send className="inline h-5 w-5 mr-2" />
                  {t("formSubmit")}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FAQSection />
        </div>
      </section>
    </div>
  );
}

function InputField({
  label,
  required,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full h-12 px-4 rounded-xl bg-muted border border-transparent focus:border-primary outline-none text-sm transition-colors"
      />
    </div>
  );
}

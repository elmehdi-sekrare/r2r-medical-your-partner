import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Clock3,
  Flame,
  Gauge,
  Home,
  MapPin,
  Navigation,
  Radio,
  ShieldCheck,
  Star,
  Timer,
  Wrench,
  Zap,
} from "lucide-react";
import { useMemo } from "react";
import { R2RLogo } from "@/components/R2RLogo";
import { useQuoteLeads, type QuoteLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/worker-dashboard")({
  component: WorkerDashboardPage,
  head: () => ({
    meta: [
      { title: "Worker Dashboard — R2R Medical" },
      {
        name: "description",
        content: "Real-time worker operations dashboard with nearby leads, map radar and live job feed.",
      },
    ],
  }),
});

type WorkerLead = {
  id: string;
  initials: string;
  client: string;
  title: string;
  category: string;
  city: string;
  distance: string;
  price: string;
  status: QuoteLead["status"] | "radar";
  color: string;
};

const fallbackLeads: WorkerLead[] = [
  {
    id: "WL-2048",
    initials: "AK",
    client: "Amine K.",
    title: "Installation concentrateur oxygène",
    category: "Oxygène",
    city: "Casablanca",
    distance: "1.8 km",
    price: "950 MAD",
    status: "nouveau",
    color: "bg-blue-500",
  },
  {
    id: "WL-2049",
    initials: "CM",
    client: "Clinique Maarif",
    title: "Devis fauteuils roulants",
    category: "Mobilité",
    city: "Rabat",
    distance: "3.4 km",
    price: "2 400 MAD",
    status: "contacte",
    color: "bg-amber-400",
  },
  {
    id: "WL-2050",
    initials: "PS",
    client: "Pharmacie Santé",
    title: "Consommables diagnostic urgent",
    category: "Diagnostic",
    city: "Marrakech",
    distance: "7.2 km",
    price: "1 180 MAD",
    status: "radar",
    color: "bg-emerald-500",
  },
];

const navItems = [
  { label: "Radar", icon: Navigation, active: true },
  { label: "Leads", icon: Flame },
  { label: "Quotes", icon: BriefcaseBusiness },
  { label: "Jobs", icon: Wrench },
  { label: "Performance", icon: Gauge },
];

const schedule = [
  { time: "09:20", label: "Lead scan", tone: "Live" },
  { time: "10:00", label: "Quote follow-up", tone: "Next" },
  { time: "12:30", label: "Delivery window", tone: "GPS" },
  { time: "15:45", label: "Client callback", tone: "Hot" },
];

const mapPins = [
  { left: "22%", top: "34%", hot: true },
  { left: "48%", top: "46%", hot: true },
  { left: "71%", top: "29%", hot: false },
  { left: "64%", top: "68%", hot: true },
  { left: "34%", top: "70%", hot: false },
];

function mapQuoteLead(lead: QuoteLead, index: number): WorkerLead {
  const product = lead.products[0];
  const client = lead.details.name || "Client R2R";
  const initials = client
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return {
    id: lead.id,
    initials: initials || "R2",
    client,
    title: product?.name ?? "Demande de devis medical",
    category: product?.category?.split(" & ")[0] ?? "Medical",
    city: lead.details.city || ["Casablanca", "Rabat", "Marrakech"][index % 3],
    distance: `${(1.4 + index * 1.7).toFixed(1)} km`,
    price: product?.quantity ? `${product.quantity * 420} MAD` : "Sur devis",
    status: lead.status,
    color: ["bg-blue-500", "bg-amber-400", "bg-purple-500", "bg-emerald-500"][index % 4],
  };
}

function MetricCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Activity;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1D9E75]/25 bg-[#111] p-5 text-white shadow-[0_0_12px_rgba(29,158,117,0.2)]">
      <div className="absolute inset-y-0 left-0 w-1 bg-[#1D9E75]" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">{label}</p>
          <p className="mt-3 text-[32px] font-black leading-none">{value}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#1D9E75]/15 text-[#1D9E75]">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

export function WorkerDashboardPage() {
  const storedLeads = useQuoteLeads();
  const leads = useMemo(
    () => (storedLeads.length ? storedLeads.map(mapQuoteLead) : fallbackLeads),
    [storedLeads],
  );
  const nearestLead = leads[0];
  const pendingQuotes = leads.filter((lead) => lead.status === "nouveau" || lead.status === "contacte").length;
  const activeJobs = leads.filter((lead) => lead.status === "devis-envoye" || lead.status === "gagne").length || 2;

  return (
    <div className="min-h-screen bg-[#f0faf6] text-[#0d1f1a]">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="relative hidden overflow-hidden bg-[#0a2e1f] p-5 text-white lg:flex lg:flex-col">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(29,158,117,0.28),transparent_28%),radial-gradient(circle_at_95%_92%,rgba(29,158,117,0.18),transparent_34%)]" />
          <div className="relative flex items-center gap-3">
            <R2RLogo size={60} />
            <div>
              <p className="font-display text-xl font-black">Worker Ops</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Live command</p>
            </div>
          </div>

          <nav className="relative mt-10 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-sm font-bold transition-colors",
                  item.active ? "bg-[#1D9E75] text-white shadow-[0_0_16px_rgba(29,158,117,0.35)]" : "text-white/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="relative mt-auto space-y-3">
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Trust Score</p>
                <ShieldCheck className="h-4 w-4 text-[#1D9E75]" />
              </div>
              <p className="mt-2 text-3xl font-black">98%</p>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div className="h-full w-[98%] rounded-full bg-[#1D9E75]" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#1D9E75]/30 bg-[#1D9E75]/15 px-4 py-3">
              <span className="text-[11px] font-black uppercase tracking-[0.18em]">Lead Heat</span>
              <span className="rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-black uppercase">Hot</span>
            </div>
            <Link to="/" className="inline-flex w-full items-center justify-center rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-white/70 hover:bg-white/8">
              <Home className="mr-2 h-4 w-4" />
              Back to site
            </Link>
          </div>
        </aside>

        <main className="flex min-w-0 flex-col">
          <section className="relative min-h-[55vh] overflow-hidden border-b border-[#0a2e1f]/10 bg-[#08120f]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(29,158,117,0.22),transparent_18%),radial-gradient(circle_at_80%_25%,rgba(29,158,117,0.14),transparent_22%),linear-gradient(135deg,#06100d,#0d1715_55%,#07100d)]" />
            <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(29,158,117,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(29,158,117,0.18)_1px,transparent_1px)] [background-size:56px_56px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0_26%,rgba(29,158,117,0.08)_26%_27%,transparent_27%_43%,rgba(29,158,117,0.06)_43%_44%,transparent_44%)]" />

            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-[#1D9E75]/30 bg-black/55 px-4 py-2 text-sm font-bold text-white shadow-[0_0_12px_rgba(29,158,117,0.2)] backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1D9E75] shadow-[0_0_10px_rgba(29,158,117,0.8)]" />
              {leads.length} leads nearby · Live radius: 10km
            </div>
            <div className="absolute right-5 top-5 z-10 flex items-center gap-2 rounded-full bg-[#1D9E75] px-4 py-2 text-sm font-black text-white shadow-[0_0_18px_rgba(29,158,117,0.38)]">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
              GPS active
            </div>

            {mapPins.map((pin, index) => (
              <div key={`${pin.left}-${pin.top}`} className="absolute" style={{ left: pin.left, top: pin.top }}>
                {pin.hot && (
                  <>
                    <span className="absolute -left-5 -top-5 h-10 w-10 animate-ping rounded-full border border-[#1D9E75]/60" />
                    <span className="absolute -left-8 -top-8 h-16 w-16 animate-pulse rounded-full border border-[#1D9E75]/30" />
                  </>
                )}
                <span className="relative grid h-5 w-5 place-items-center rounded-full bg-[#1D9E75] shadow-[0_0_18px_rgba(29,158,117,0.8)]">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
              </div>
            ))}

            <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white/25 bg-[#1D9E75] text-xs font-black text-white shadow-[0_0_28px_rgba(29,158,117,0.65)]">
              YOU
            </div>

            <div className="absolute bottom-5 left-5 right-5 z-10 rounded-3xl border border-white/12 bg-black/65 p-4 text-white shadow-[0_0_24px_rgba(29,158,117,0.22)] backdrop-blur md:left-1/2 md:right-auto md:w-[520px] md:-translate-x-1/2">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1D9E75]/20 text-[#1D9E75]">
                    <Wrench className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#1D9E75]">Nearest lead</p>
                    <p className="mt-1 font-display text-lg font-black">{nearestLead.title}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-[#1D9E75]">{nearestLead.price}</p>
                  <p className="text-xs text-white/55">{nearestLead.distance} · {nearestLead.category}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-5 p-5 lg:grid-cols-4">
            <MetricCard label="Nearby Leads" value={String(leads.length)} icon={Radio} />
            <MetricCard label="Pending Quotes" value={String(pendingQuotes)} icon={Timer} />
            <MetricCard label="Active Jobs" value={String(activeJobs)} icon={BriefcaseBusiness} />
            <MetricCard label="Win Rate" value="74%" icon={Star} />
          </section>

          <section className="grid flex-1 gap-5 px-5 pb-5 xl:grid-cols-[1fr_380px]">
            <div className="rounded-3xl border border-[#0a2e1f]/10 bg-[#f8fffe] p-5 shadow-[0_0_12px_rgba(29,158,117,0.12)]">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.65)]" />
                    <h1 className="font-display text-2xl font-black">Hot Leads Nearby</h1>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#0d1f1a]/55">Live requests ranked by distance, urgency and value.</p>
                </div>
                <span className="rounded-full bg-[#1D9E75]/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#1D9E75]">
                  Live feed
                </span>
              </div>

              <div className="space-y-3">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="group grid gap-4 rounded-2xl border border-[#0a2e1f]/10 bg-[#111] p-4 text-white transition-all hover:border-[#1D9E75]/45 hover:shadow-[0_0_16px_rgba(29,158,117,0.22)] md:grid-cols-[1fr_auto]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-black text-white", lead.color)}>
                        {lead.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate font-display text-lg font-black">{lead.title}</p>
                          <span className="rounded-full bg-blue-500/15 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-blue-300">
                            {lead.category}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/55">
                          <span>{lead.client}</span>
                          <span>·</span>
                          <span>{lead.city}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2 py-1 text-white/75">
                            <MapPin className="h-3 w-3 text-[#1D9E75]" />
                            {lead.distance}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 md:justify-end">
                      <p className="text-xl font-black text-[#1D9E75]">{lead.price}</p>
                      <button className="h-10 rounded-xl bg-[#1D9E75] px-4 text-sm font-black text-white shadow-[0_0_12px_rgba(29,158,117,0.28)]">
                        Accept
                      </button>
                      <button className="h-10 rounded-xl border border-white/10 px-4 text-sm font-bold text-white/65 hover:bg-white/8">
                        Skip
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#0a2e1f]/10 bg-[#f8fffe] p-5 shadow-[0_0_12px_rgba(29,158,117,0.12)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#1D9E75]">Today's Schedule</p>
                  <h2 className="mt-1 font-display text-2xl font-black">Compact runway</h2>
                </div>
                <Clock3 className="h-6 w-6 text-[#1D9E75]" />
              </div>
              <div className="mt-5 space-y-3">
                {schedule.map((item) => (
                  <div key={`${item.time}-${item.label}`} className="flex items-center gap-3 rounded-2xl border border-[#0a2e1f]/10 bg-[#f0faf6] p-3">
                    <div className="rounded-xl bg-[#0a2e1f] px-3 py-2 text-sm font-black text-white">{item.time}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-black">{item.label}</p>
                      <p className="text-xs font-semibold text-[#0d1f1a]/50">Auto-synced operations strip</p>
                    </div>
                    <span className="rounded-full bg-[#1D9E75]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#1D9E75]">
                      {item.tone}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-3xl bg-[#0a2e1f] p-5 text-white">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white/45">Radar density</p>
                  <Zap className="h-5 w-5 text-[#1D9E75]" />
                </div>
                <p className="mt-3 text-4xl font-black">82%</p>
                <p className="mt-1 text-sm text-white/55">Lead heat is above normal for your area.</p>
              </div>
            </div>
          </section>

          <div className="border-t border-[#1D9E75]/20 bg-[#0a2e1f] px-5 py-3 text-sm font-semibold text-white/70">
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#1D9E75] shadow-[0_0_10px_rgba(29,158,117,0.9)]" />
            Online · {leads.length} leads in radar · GPS active · Last refresh: 2s ago
          </div>
        </main>
      </div>
    </div>
  );
}

import { DEVELOPER } from "@/lib/developer";

/**
 * "Built by El Mehdi" badge: fixed bottom-left, 36px pill (logo-only 38px square under 810px).
 * Sits just above the WhatsApp button, which already uses the bottom-left corner.
 */
export function MLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2 21V6.4L5.4 3h1.4L12 9.9 17.2 3H22v18h-4.6v-9.8L12 18.3l-5.4-7.1V21z" />
    </svg>
  );
}

export function BuiltByBadge({ label = "Built by El Mehdi" }: { label?: string }) {
  return (
    <a
      href={DEVELOPER.linkedin}
      target="_blank"
      rel="noopener"
      aria-label={`${label} (opens in a new tab)`}
      className={[
        "fixed z-20 left-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))]",
        "sm:left-6 sm:bottom-[calc(6.125rem+env(safe-area-inset-bottom,0px))]",
        "inline-flex items-center justify-center gap-[7px] rounded-[12px] bg-white text-[#0b0b0c] no-underline",
        "size-[38px] p-2 min-[810px]:size-auto min-[810px]:h-9 min-[810px]:py-0 min-[810px]:pl-[10px] min-[810px]:pr-3",
        "font-medium text-[13px] leading-none tracking-[0.01em] whitespace-nowrap antialiased",
        "shadow-[0_0_0_1px_rgba(0,0,0,.06),0_1px_1px_rgba(0,0,0,.18),0_2px_8px_rgba(0,0,0,.08)]",
        "transition-[transform,box-shadow] duration-200 hover:-translate-y-px",
        "hover:shadow-[0_0_0_1px_rgba(0,0,0,.08),0_2px_4px_rgba(0,0,0,.16),0_6px_16px_rgba(0,0,0,.10)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0c] print:hidden",
      ].join(" ")}
      style={{ fontFamily: '"Instrument Sans", "Inter", system-ui, sans-serif' }}
    >
      <MLogo className="size-[18px] shrink-0 min-[810px]:size-[14px]" />
      <span className="hidden min-[810px]:inline">{label}</span>
    </a>
  );
}

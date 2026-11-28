/** Visible marker for a figure or detail the sponsor has not yet approved. */
export function PendingMark({ label = "Awaiting sponsor approval", tone = "light" }: { label?: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-block rounded-tag border border-dashed px-1.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide ${
        tone === "dark" ? "border-white/40 text-white/80" : "border-ink/30 text-ink"
      }`}
    >
      {label}
    </span>
  );
}

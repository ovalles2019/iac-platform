import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  detail: string;
  icon?: LucideIcon;
  className?: string;
}

export function StatCard({ label, value, detail, icon: Icon, className = "" }: StatCardProps) {
  return (
    <div
      className={`animate-slide-up rounded-2xl border border-canvas-deep/60 bg-surface p-6 shadow-soft ${className}`}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint">
          {label}
        </p>
        {Icon && (
          <div className="rounded-lg bg-accent-wash p-2">
            <Icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
          </div>
        )}
      </div>
      <p className="mt-4 font-display text-4xl font-semibold text-ink">{value}</p>
      <p className="mt-1 text-sm text-ink-muted">{detail}</p>
    </div>
  );
}

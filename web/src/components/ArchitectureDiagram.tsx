import { architectureLayers } from "../data/platform";

export function ArchitectureDiagram() {
  return (
    <div className="rounded-3xl border border-canvas-deep/60 bg-surface p-8 shadow-soft">
      <h3 className="font-display text-2xl font-semibold text-ink">
        Architecture
      </h3>
      <p className="mt-1 text-sm text-ink-muted">
        Three-tier VPC with private compute and isolated data layer
      </p>

      <div className="mt-8 space-y-4">
        {architectureLayers.map((layer, index) => (
          <div key={layer.tier} className="animate-slide-up" style={{ animationDelay: `${index * 0.08}s` }}>
            <div className="mb-2 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                {layer.tier}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-canvas-deep to-transparent" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {layer.items.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-canvas-deep/50 bg-canvas/80 px-4 py-3 text-sm font-medium text-ink-soft transition-colors hover:border-accent-light hover:bg-accent-wash/30"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl bg-espresso/5 px-4 py-3">
        <div className="h-px flex-1 bg-canvas-deep" />
        <span className="text-xs font-medium uppercase tracking-widest text-ink-faint">
          Internet → ALB → EC2 → RDS / S3 / Secrets
        </span>
        <div className="h-px flex-1 bg-canvas-deep" />
      </div>
    </div>
  );
}

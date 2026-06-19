import { ArrowUpRight, CheckCircle2, Clock, Loader2 } from "lucide-react";
import type { Environment } from "../data/platform";

const statusConfig = {
  healthy: {
    label: "Healthy",
    icon: CheckCircle2,
    dot: "bg-status-healthy",
    badge: "bg-sage-wash text-status-healthy",
  },
  deploying: {
    label: "Deploying",
    icon: Loader2,
    dot: "bg-status-warning",
    badge: "bg-accent-wash text-accent-hover",
  },
  idle: {
    label: "Awaiting",
    icon: Clock,
    dot: "bg-status-idle",
    badge: "bg-canvas-muted text-ink-muted",
  },
};

interface EnvironmentCardProps {
  env: Environment;
  index: number;
}

export function EnvironmentCard({ env, index }: EnvironmentCardProps) {
  const config = statusConfig[env.status];
  const StatusIcon = config.icon;

  return (
    <article
      className={`stagger-${index + 1} animate-slide-up group relative overflow-hidden rounded-3xl border border-canvas-deep/60 bg-surface shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elevated`}
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent-wash opacity-60 transition-transform duration-500 group-hover:scale-110" />

      <div className="relative p-7">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint">
              {env.label}
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-ink">
              {env.name}
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${config.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
            {config.label}
          </span>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-xs text-ink-faint">VPC CIDR</dt>
            <dd className="mt-0.5 font-mono text-sm text-ink-soft">{env.vpcCidr}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-faint">Region</dt>
            <dd className="mt-0.5 text-sm text-ink-soft">{env.region}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-faint">Instances</dt>
            <dd className="mt-0.5 text-sm text-ink-soft">{env.instances} EC2</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-faint">Database</dt>
            <dd className="mt-0.5 text-sm text-ink-soft">
              {env.rdsClass}
              {env.multiAz && " · Multi-AZ"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-between border-t border-canvas-deep/50 pt-5">
          <div className="flex items-center gap-2 text-sm text-ink-muted">
            <StatusIcon
              className={`h-4 w-4 ${env.status === "deploying" ? "animate-spin text-accent" : "text-ink-faint"}`}
              strokeWidth={1.75}
            />
            Last deploy: {env.lastDeploy}
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            View details
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </article>
  );
}

import { Plus, Terminal } from "lucide-react";
import { EnvironmentCard } from "../components/EnvironmentCard";
import { Header } from "../components/Header";
import { environments } from "../data/platform";

export function EnvironmentsPage() {
  return (
    <div className="animate-fade-in">
      <Header
        title="Environments"
        subtitle="Isolated dev and prod stacks with separate state files, sizing profiles, and deployment gates."
        action={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-accent-hover hover:shadow-card"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            New environment
          </button>
        }
      />

      <div className="mb-10 grid gap-6 lg:grid-cols-2">
        {environments.map((env, index) => (
          <EnvironmentCard key={env.id} env={env} index={index} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ComparisonTable />
        <CommandsPanel />
      </div>
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    { feature: "VPC CIDR", dev: "10.10.0.0/16", prod: "10.20.0.0/16" },
    { feature: "NAT Gateways", dev: "1", prod: "2" },
    { feature: "EC2 Instance", dev: "t3.micro", prod: "t3.small" },
    { feature: "ASG Capacity", dev: "1 – 2", prod: "2 – 6" },
    { feature: "RDS Class", dev: "db.t4g.micro", prod: "db.t4g.small" },
    { feature: "Multi-AZ RDS", dev: "No", prod: "Yes" },
    { feature: "Deletion Protection", dev: "Off", prod: "On" },
    { feature: "Backup Retention", dev: "1 day", prod: "7 days" },
  ];

  return (
    <div className="rounded-3xl border border-canvas-deep/60 bg-surface shadow-soft">
      <div className="border-b border-canvas-deep/50 px-6 py-5">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Environment Comparison
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-canvas-deep/40 text-xs uppercase tracking-widest text-ink-faint">
              <th className="px-6 py-4 font-semibold">Setting</th>
              <th className="px-6 py-4 font-semibold">Dev</th>
              <th className="px-6 py-4 font-semibold">Prod</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-canvas-deep/30 transition-colors last:border-0 hover:bg-canvas/60"
              >
                <td className="px-6 py-4 font-medium text-ink-soft">{row.feature}</td>
                <td className="px-6 py-4 text-ink-muted">{row.dev}</td>
                <td className="px-6 py-4 text-ink-muted">{row.prod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CommandsPanel() {
  const commands = [
    { label: "Plan dev", cmd: "make plan ENV=dev" },
    { label: "Apply prod", cmd: "make apply ENV=prod" },
    { label: "Configure", cmd: "make configure ENV=dev" },
    { label: "Validate", cmd: "make validate" },
  ];

  return (
    <div className="rounded-3xl border border-canvas-deep/60 bg-espresso p-6 text-white shadow-elevated">
      <div className="mb-6 flex items-center gap-3">
        <Terminal className="h-5 w-5 text-accent-light" strokeWidth={1.75} />
        <h2 className="font-display text-2xl font-semibold">Quick Commands</h2>
      </div>
      <div className="space-y-3">
        {commands.map(({ label, cmd }) => (
          <div
            key={cmd}
            className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10 transition-colors hover:bg-white/8"
          >
            <p className="text-xs uppercase tracking-widest text-white/40">{label}</p>
            <code className="mt-2 block font-mono text-sm text-accent-light">{cmd}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

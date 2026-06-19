import { ExternalLink, ShieldCheck } from "lucide-react";
import { Header } from "../components/Header";
import { PipelineFlow } from "../components/PipelineFlow";
import { WorkflowRow } from "../components/WorkflowRow";
import { pipelineSteps, workflows } from "../data/platform";

export function DeploymentsPage() {
  return (
    <div className="animate-fade-in">
      <Header
        title="Deployments"
        subtitle="GitHub Actions orchestrates validation on pull requests, automatic dev applies on merge, and gated prod promotion."
        action={
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-canvas-deep bg-surface px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-soft transition-all hover:border-accent-light hover:text-accent"
          >
            View on GitHub
            <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
          </a>
        }
      />

      <div className="mb-10">
        <PipelineFlow steps={pipelineSteps} />
      </div>

      <div className="mb-10 grid gap-6 lg:grid-cols-3">
        <MetricCard label="Pull request checks" value="3" detail="validate · lint · plan" />
        <MetricCard label="Auto-deploy" value="dev" detail="on merge to main" />
        <MetricCard label="Prod gate" value="Manual" detail="required reviewers" />
      </div>

      <section className="rounded-3xl border border-canvas-deep/60 bg-surface shadow-soft">
        <div className="border-b border-canvas-deep/50 px-6 py-5">
          <h2 className="font-display text-2xl font-semibold text-ink">Workflows</h2>
        </div>
        <div className="divide-y divide-canvas-deep/40 px-2 py-2">
          {workflows.map((workflow) => (
            <WorkflowRow key={workflow.id} workflow={workflow} />
          ))}
        </div>
      </section>

      <div className="mt-10 rounded-3xl border border-sage-light bg-sage-wash/50 p-6">
        <div className="flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 shrink-0 text-sage" strokeWidth={1.75} />
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              Required GitHub Secrets
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Configure <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">AWS_ROLE_ARN</code>,{" "}
              <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">TF_STATE_BUCKET</code>,{" "}
              <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">TF_STATE_DYNAMODB_TABLE</code>,{" "}
              <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">SSH_KEY_NAME</code>, and{" "}
              <code className="rounded bg-white/60 px-1.5 py-0.5 text-xs">ADMIN_CIDR</code>{" "}
              before running plan or apply workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-canvas-deep/60 bg-surface p-6 text-center shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint">{label}</p>
      <p className="mt-3 font-display text-4xl font-semibold text-accent">{value}</p>
      <p className="mt-1 text-sm text-ink-muted">{detail}</p>
    </div>
  );
}

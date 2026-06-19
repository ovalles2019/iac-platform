import { GitBranch, Hand, PlayCircle } from "lucide-react";
import type { Workflow } from "../data/platform";

const statusStyles = {
  passing: {
    label: "Passing",
    className: "bg-sage-wash text-status-healthy",
  },
  pending: {
    label: "Pending",
    className: "bg-accent-wash text-accent-hover",
  },
  manual: {
    label: "Manual",
    className: "bg-canvas-muted text-ink-muted",
  },
};

interface WorkflowRowProps {
  workflow: Workflow;
}

export function WorkflowRow({ workflow }: WorkflowRowProps) {
  const style = statusStyles[workflow.status];
  const TriggerIcon = workflow.status === "manual" ? Hand : GitBranch;

  return (
    <div className="flex items-center gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-canvas/80">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-muted">
        {workflow.status === "manual" ? (
          <PlayCircle className="h-5 w-5 text-ink-muted" strokeWidth={1.75} />
        ) : (
          <GitBranch className="h-5 w-5 text-accent" strokeWidth={1.75} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-medium text-ink">{workflow.name}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-muted">
          <TriggerIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
          {workflow.trigger}
        </p>
      </div>

      <div className="hidden text-right sm:block">
        <p className="text-xs text-ink-faint">Last run</p>
        <p className="text-sm text-ink-muted">{workflow.lastRun}</p>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${style.className}`}
      >
        {style.label}
      </span>
    </div>
  );
}

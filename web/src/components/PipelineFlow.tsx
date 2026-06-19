import { Check, Circle, Play } from "lucide-react";
import type { PipelineStep } from "../data/platform";

interface PipelineFlowProps {
  steps: PipelineStep[];
}

export function PipelineFlow({ steps }: PipelineFlowProps) {
  return (
    <div className="rounded-3xl border border-canvas-deep/60 bg-surface p-8 shadow-soft">
      <h3 className="font-display text-2xl font-semibold text-ink">
        Deployment Pipeline
      </h3>
      <p className="mt-1 text-sm text-ink-muted">
        From infrastructure bootstrap to application configuration
      </p>

      <div className="mt-8 flex flex-col gap-0 md:flex-row md:items-start md:gap-0">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const icon =
            step.status === "complete" ? (
              <Check className="h-4 w-4" strokeWidth={2.5} />
            ) : step.status === "active" ? (
              <Play className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <Circle className="h-3.5 w-3.5" strokeWidth={1.75} />
            );

          const nodeClass =
            step.status === "complete"
              ? "bg-sage text-white"
              : step.status === "active"
                ? "bg-accent text-white ring-4 ring-accent-wash"
                : "bg-canvas-muted text-ink-faint ring-1 ring-canvas-deep";

          return (
            <div key={step.name} className="flex flex-1 flex-col md:flex-row md:items-center">
              <div className="flex items-center gap-4 md:flex-col md:gap-3 md:text-center">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all ${nodeClass}`}
                >
                  {icon}
                </div>
                <div className="md:px-2">
                  <p
                    className={`text-sm font-semibold ${step.status === "upcoming" ? "text-ink-faint" : "text-ink"}`}
                  >
                    {step.name}
                  </p>
                  <p className="text-xs text-ink-faint">{step.tool}</p>
                </div>
              </div>
              {!isLast && (
                <div
                  className={`ml-5 h-8 w-px md:mx-0 md:mt-0 md:h-px md:flex-1 md:self-[1.25rem] ${
                    step.status === "complete" ? "bg-sage-light" : "bg-canvas-deep"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

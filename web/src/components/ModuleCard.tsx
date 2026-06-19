import { ChevronRight } from "lucide-react";
import type { Module } from "../data/platform";

interface ModuleCardProps {
  module: Module;
  index: number;
}

export function ModuleCard({ module, index }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <article
      className={`stagger-${index + 1} animate-slide-up flex flex-col rounded-2xl border border-canvas-deep/60 bg-surface p-6 shadow-soft transition-all duration-300 hover:border-accent-light hover:shadow-card`}
    >
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-canvas-muted p-3 ring-1 ring-canvas-deep/50">
          <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-semibold text-ink">
              {module.name}
            </h3>
            <span className="rounded-full bg-sage-wash px-2.5 py-0.5 text-xs font-semibold text-sage">
              {module.resources} resources
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {module.description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-canvas-deep/40 pt-4">
        <code className="text-xs text-ink-faint">{module.path}</code>
        <ChevronRight className="h-4 w-4 text-ink-faint" strokeWidth={1.75} />
      </div>
    </article>
  );
}

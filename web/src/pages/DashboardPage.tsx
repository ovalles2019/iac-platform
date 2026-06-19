import { Boxes, Cloud, GitBranch, Layers } from "lucide-react";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { EnvironmentCard } from "../components/EnvironmentCard";
import { Header } from "../components/Header";
import { PipelineFlow } from "../components/PipelineFlow";
import { StatCard } from "../components/StatCard";
import { WorkflowRow } from "../components/WorkflowRow";
import {
  cloudProvider,
  environments,
  pipelineSteps,
  stats,
  workflows,
} from "../data/platform";

export function DashboardPage() {
  const CloudIcon = cloudProvider.icon;

  return (
    <div className="animate-fade-in">
      <Header
        title="Platform Overview"
        subtitle="Provision and configure AWS infrastructure with Terraform modules and Ansible roles — from VPC to production-ready compute."
        action={
          <div className="inline-flex items-center gap-2 rounded-full border border-canvas-deep bg-surface px-4 py-2 text-sm shadow-soft">
            <CloudIcon className="h-4 w-4 text-accent" strokeWidth={1.75} />
            <span className="font-medium text-ink-soft">{cloudProvider.name}</span>
          </div>
        }
      />

      <div className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const icons = [Boxes, Layers, GitBranch, Cloud];
          const Icon = icons[index];
          return (
            <StatCard
              key={stat.label}
              {...stat}
              icon={Icon}
              className={`stagger-${index + 1}`}
            />
          );
        })}
      </div>

      <div className="mb-10 grid gap-6 lg:grid-cols-2">
        {environments.map((env, index) => (
          <EnvironmentCard key={env.id} env={env} index={index} />
        ))}
      </div>

      <div className="mb-10 grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <PipelineFlow steps={pipelineSteps} />
        </div>
        <div className="xl:col-span-2">
          <ArchitectureDiagram />
        </div>
      </div>

      <section className="rounded-3xl border border-canvas-deep/60 bg-surface shadow-soft">
        <div className="border-b border-canvas-deep/50 px-6 py-5">
          <h2 className="font-display text-2xl font-semibold text-ink">
            GitHub Actions
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            CI validation, Terraform plan/apply, and Ansible deployment
          </p>
        </div>
        <div className="divide-y divide-canvas-deep/40 px-2 py-2">
          {workflows.map((workflow) => (
            <WorkflowRow key={workflow.id} workflow={workflow} />
          ))}
        </div>
      </section>
    </div>
  );
}

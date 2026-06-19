import { ModuleCard } from "../components/ModuleCard";
import { Header } from "../components/Header";
import { cloudProvider, modules } from "../data/platform";

export function InfrastructurePage() {
  const CloudIcon = cloudProvider.icon;

  return (
    <div className="animate-fade-in">
      <Header
        title="Infrastructure Modules"
        subtitle="Composable Terraform modules wired together per environment — networking first, then security, storage, secrets, and compute."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {cloudProvider.services.map((service) => (
          <span
            key={service}
            className="rounded-full border border-canvas-deep bg-surface px-4 py-1.5 text-sm font-medium text-ink-soft shadow-soft"
          >
            {service}
          </span>
        ))}
      </div>

      <div className="mb-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((mod, index) => (
          <ModuleCard key={mod.id} module={mod} index={index} />
        ))}
      </div>

      <div className="rounded-3xl border border-canvas-deep/60 bg-gradient-to-br from-surface to-canvas-muted p-8 shadow-soft">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-accent-wash p-4">
            <CloudIcon className="h-6 w-6 text-accent" strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Module Dependency Order
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              Bootstrap remote state, then apply environments in module order:{" "}
              <strong className="font-medium text-ink-soft">networking</strong> →{" "}
              <strong className="font-medium text-ink-soft">security</strong> →{" "}
              <strong className="font-medium text-ink-soft">secrets</strong> →{" "}
              <strong className="font-medium text-ink-soft">storage</strong> →{" "}
              <strong className="font-medium text-ink-soft">iam</strong> →{" "}
              <strong className="font-medium text-ink-soft">compute</strong>.
              Ansible configures instances after Terraform outputs are available.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

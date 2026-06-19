import {
  BookOpen,
  FileText,
  FolderTree,
  KeyRound,
  Terminal,
} from "lucide-react";
import { Header } from "../components/Header";

const docSections = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Bootstrap remote state, configure dev, and run your first apply.",
    links: ["README.md", "Makefile targets", "terraform.tfvars.example"],
  },
  {
    icon: FolderTree,
    title: "Repository Layout",
    description: "Terraform modules, environment configs, and Ansible roles.",
    links: ["terraform/modules/", "terraform/environments/", "ansible/roles/"],
  },
  {
    icon: KeyRound,
    title: "Secrets Management",
    description: "RDS credentials and app config via AWS Secrets Manager.",
    links: ["modules/secrets/", "roles/secrets-fetch/", "Never commit .tfvars"],
  },
  {
    icon: Terminal,
    title: "GitHub Actions",
    description: "OIDC setup, repository secrets, and environment gates.",
    links: [".github/GITHUB_SETUP.md", "ci.yml", "terraform-plan.yml"],
  },
  {
    icon: FileText,
    title: "Ansible Playbooks",
    description: "Configuration management after infrastructure is provisioned.",
    links: ["playbooks/site.yml", "playbooks/bootstrap.yml", "generate-inventory.sh"],
  },
];

export function DocsPage() {
  return (
    <div className="animate-fade-in">
      <Header
        title="Documentation"
        subtitle="Reference guides for provisioning, configuring, and deploying the platform."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {docSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <article
              key={section.title}
              className={`stagger-${index + 1} animate-slide-up rounded-3xl border border-canvas-deep/60 bg-surface p-7 shadow-soft transition-all hover:shadow-card`}
            >
              <div className="mb-4 inline-flex rounded-xl bg-accent-wash p-3">
                <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {section.description}
              </p>
              <ul className="mt-5 space-y-2">
                {section.links.map((link) => (
                  <li
                    key={link}
                    className="flex items-center gap-2 text-sm text-ink-soft before:h-1 before:w-1 before:rounded-full before:bg-accent"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-10 overflow-hidden rounded-3xl border border-canvas-deep/60 bg-espresso shadow-elevated">
        <div className="border-b border-white/10 px-6 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
            Quick start
          </p>
        </div>
        <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-accent-light">
{`# Bootstrap remote state
cd terraform/global/bootstrap && terraform apply

# Provision dev
make apply ENV=dev

# Configure servers
make configure ENV=dev

# Launch dashboard UI
cd web && npm install && npm run dev`}
        </pre>
      </div>
    </div>
  );
}

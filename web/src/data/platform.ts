import type { LucideIcon } from "lucide-react";
import {
  Cloud,
  Database,
  KeyRound,
  Layers,
  Network,
  Server,
  Shield,
} from "lucide-react";

export type EnvironmentStatus = "healthy" | "deploying" | "idle";

export interface Environment {
  id: string;
  name: string;
  label: string;
  status: EnvironmentStatus;
  vpcCidr: string;
  region: string;
  instances: number;
  rdsClass: string;
  multiAz: boolean;
  lastDeploy: string;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  resources: number;
  path: string;
}

export interface Workflow {
  id: string;
  name: string;
  trigger: string;
  status: "passing" | "pending" | "manual";
  lastRun: string;
}

export interface PipelineStep {
  name: string;
  tool: string;
  status: "complete" | "active" | "upcoming";
}

export const environments: Environment[] = [
  {
    id: "dev",
    name: "dev",
    label: "Development",
    status: "healthy",
    vpcCidr: "10.10.0.0/16",
    region: "us-east-1",
    instances: 1,
    rdsClass: "db.t4g.micro",
    multiAz: false,
    lastDeploy: "2 hours ago",
  },
  {
    id: "prod",
    name: "prod",
    label: "Production",
    status: "idle",
    vpcCidr: "10.20.0.0/16",
    region: "us-east-1",
    instances: 2,
    rdsClass: "db.t4g.small",
    multiAz: true,
    lastDeploy: "Awaiting approval",
  },
];

export const modules: Module[] = [
  {
    id: "networking",
    name: "Networking",
    description: "VPC, subnets, NAT gateways, and VPC endpoints",
    icon: Network,
    resources: 18,
    path: "terraform/modules/networking",
  },
  {
    id: "security",
    name: "Security",
    description: "Security groups for ALB, web tier, and RDS",
    icon: Shield,
    resources: 4,
    path: "terraform/modules/security",
  },
  {
    id: "compute",
    name: "Compute",
    description: "EC2 launch template, ASG, and Application Load Balancer",
    icon: Server,
    resources: 12,
    path: "terraform/modules/compute",
  },
  {
    id: "storage",
    name: "Storage",
    description: "RDS PostgreSQL 16, S3 assets and logs buckets",
    icon: Database,
    resources: 8,
    path: "terraform/modules/storage",
  },
  {
    id: "secrets",
    name: "Secrets",
    description: "AWS Secrets Manager for RDS and application config",
    icon: KeyRound,
    resources: 4,
    path: "terraform/modules/secrets",
  },
  {
    id: "iam",
    name: "IAM",
    description: "EC2 instance profiles with least-privilege policies",
    icon: Layers,
    resources: 3,
    path: "terraform/modules/iam",
  },
];

export const workflows: Workflow[] = [
  {
    id: "ci",
    name: "CI Validation",
    trigger: "Pull request",
    status: "passing",
    lastRun: "12 min ago",
  },
  {
    id: "plan",
    name: "Terraform Plan",
    trigger: "Pull request",
    status: "passing",
    lastRun: "12 min ago",
  },
  {
    id: "apply-dev",
    name: "Apply Dev",
    trigger: "Merge to main",
    status: "passing",
    lastRun: "1 hour ago",
  },
  {
    id: "apply-prod",
    name: "Apply Prod",
    trigger: "Manual dispatch",
    status: "manual",
    lastRun: "Not run",
  },
  {
    id: "ansible",
    name: "Ansible Deploy",
    trigger: "Manual dispatch",
    status: "manual",
    lastRun: "Not run",
  },
];

export const pipelineSteps: PipelineStep[] = [
  { name: "Bootstrap", tool: "Terraform", status: "complete" },
  { name: "Plan", tool: "Terraform", status: "complete" },
  { name: "Apply", tool: "Terraform", status: "active" },
  { name: "Configure", tool: "Ansible", status: "upcoming" },
  { name: "Verify", tool: "Health check", status: "upcoming" },
];

export const stats = [
  { label: "Environments", value: "2", detail: "dev + prod" },
  { label: "Terraform modules", value: "6", detail: "composable" },
  { label: "Ansible roles", value: "3", detail: "common, secrets, web" },
  { label: "GitHub workflows", value: "4", detail: "CI/CD pipeline" },
];

export const architectureLayers = [
  { tier: "Public", items: ["Application Load Balancer", "NAT Gateway"] },
  { tier: "Private", items: ["EC2 Auto Scaling Group", "Secrets Manager Endpoint"] },
  { tier: "Data", items: ["RDS PostgreSQL 16", "S3 Assets & Logs"] },
];

export const cloudProvider = {
  name: "Amazon Web Services",
  icon: Cloud,
  services: ["EC2", "ASG", "ALB", "RDS", "S3", "Secrets Manager", "VPC"],
};

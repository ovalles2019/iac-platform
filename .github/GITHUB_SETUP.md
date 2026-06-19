# GitHub Actions setup

This repository uses GitHub Actions for validation, Terraform plan/apply, and Ansible deployment.

## Workflows

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| `ci.yml` | PR + push to `main` | `terraform fmt/validate`, `ansible-lint` (no AWS creds) |
| `terraform-plan.yml` | Pull requests | Terraform plan for `dev` and `prod`, posts results as PR comments |
| `terraform-apply.yml` | Manual, or push to `main` when `ENABLE_AUTO_APPLY=true` | Terraform apply; optional Ansible |
| `ansible-deploy.yml` | Manual | Run Ansible against an existing environment |

## 1. Create the GitHub repository

```bash
cd Terraform_Project
git init
git add .
git commit -m "Initial IaC platform scaffold"
gh repo create iac-platform --private --source=. --push
```

## 2. Configure AWS OIDC (recommended)

Create an IAM OIDC identity provider for GitHub Actions and an IAM role GitHub can assume.

Trust policy (replace `ORG`, `REPO`, and account ID):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
        },
        "StringLike": {
          "token.actions.githubusercontent.com:sub": "repo:ORG/REPO:*"
        }
      }
    }
  ]
}
```

Attach policies the role needs:

- Terraform state: S3 bucket + DynamoDB lock table access
- Infrastructure: broad enough for your modules (or scoped by tag)
- Ansible inventory script: `autoscaling:DescribeAutoScalingGroups`, `ec2:DescribeInstances`

## 3. GitHub repository secrets

Add these under **Settings → Secrets and variables → Actions**:

| Secret | Example | Used by |
|--------|---------|---------|
| `AWS_ROLE_ARN` | `arn:aws:iam::123456789012:role/github-actions-terraform` | Plan/apply (OIDC — recommended) |
| `AWS_ACCESS_KEY_ID` | — | Plan/apply (fallback if OIDC not set) |
| `AWS_SECRET_ACCESS_KEY` | — | Plan/apply (fallback if OIDC not set) |
| `TF_STATE_BUCKET` | `iac-platform-terraform-state-123456789012` | Plan/apply |
| `TF_STATE_DYNAMODB_TABLE` | `iac-platform-terraform-locks` | Plan/apply |
| `SSH_KEY_NAME` | `your-ec2-keypair-name` | Plan/apply |
| `ADMIN_CIDR` | `203.0.113.10/32` | Plan/apply |

Use **either** OIDC (`AWS_ROLE_ARN`) **or** access keys (`AWS_ACCESS_KEY_ID` + `AWS_SECRET_ACCESS_KEY`).

Optional repository variables:

| Variable | Default | Purpose |
|----------|---------|---------|
| `AWS_REGION` | `us-east-1` | AWS region for all workflows |
| `ENABLE_AUTO_APPLY` | unset (off) | Set to `true` to auto-apply dev on merge to `main` |

## 4. GitHub environments

Create two environments under **Settings → Environments**:

### `dev`
- No required reviewers
- Auto-apply on merge is **off by default** — set variable `ENABLE_AUTO_APPLY=true` to enable

### `prod`
- Enable **Required reviewers** (recommended)
- Prod apply only runs via **Actions → Terraform Apply → Run workflow** and selecting `prod`

## 5. Typical workflow

1. Open a PR → `ci.yml` validates code; `terraform-plan.yml` plans if AWS secrets are set
2. Configure secrets (see above) → re-run workflows or open a new PR
3. Merge to `main` → apply runs only if `ENABLE_AUTO_APPLY=true` and secrets exist; otherwise run **Terraform Apply** manually
4. Promote to prod → manually run **Terraform Apply** with `environment=prod`
5. Reconfigure servers → run **Ansible Deploy** for the target environment

## 6. Ansible from GitHub Actions

Web instances are in **private subnets**. For Ansible to succeed from GitHub-hosted runners you need one of:

- A self-hosted runner inside the VPC
- AWS SSM Session Manager (`amazon.aws.aws_ssm` connection plugin)
- A bastion host reachable from the public internet

Until connectivity exists, use the Ansible workflow only from a self-hosted runner or run `make configure ENV=dev` locally over VPN/bastion.

## 7. Branch protection (recommended)

On `main`:

- Require status checks: `Terraform validate (dev)`, `Terraform validate (prod)`, `Ansible lint`
- Require pull request reviews before merging
- Do not allow bypassing required checks

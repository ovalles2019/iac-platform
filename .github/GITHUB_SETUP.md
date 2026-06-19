# GitHub Actions setup

This repository uses GitHub Actions for validation, Terraform plan/apply, and Ansible deployment.

## Workflows

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| `ci.yml` | PR + push to `main` | `terraform fmt/validate`, `ansible-lint` (no AWS creds) |
| `terraform-plan.yml` | Pull requests | Terraform plan for `dev` and `prod`, posts results as PR comments |
| `terraform-apply.yml` | Push to `main` (dev only) or manual | Terraform apply; optional Ansible on dev |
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
| `AWS_ROLE_ARN` | `arn:aws:iam::123456789012:role/github-actions-terraform` | All AWS workflows |
| `TF_STATE_BUCKET` | `iac-platform-terraform-state-123456789012` | Plan/apply |
| `TF_STATE_DYNAMODB_TABLE` | `iac-platform-terraform-locks` | Plan/apply |
| `SSH_KEY_NAME` | `your-ec2-keypair-name` | Plan/apply |
| `ADMIN_CIDR` | `203.0.113.10/32` | Plan/apply |

Optional repository variable:

| Variable | Default | Purpose |
|----------|---------|---------|
| `AWS_REGION` | `us-east-1` | AWS region for all workflows |

## 4. GitHub environments

Create two environments under **Settings → Environments**:

### `dev`
- No required reviewers (auto-apply on merge to `main` is enabled)
- Same secrets as repository, or environment-specific overrides

### `prod`
- Enable **Required reviewers** (recommended)
- Prod apply only runs via **Actions → Terraform Apply → Run workflow** and selecting `prod`

## 5. Typical workflow

1. Open a PR → `ci.yml` validates code, `terraform-plan.yml` posts plan comments
2. Merge to `main` → `terraform-apply.yml` applies **dev** automatically
3. Promote to prod → manually run **Terraform Apply** with `environment=prod`
4. Reconfigure servers → run **Ansible Deploy** for the target environment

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

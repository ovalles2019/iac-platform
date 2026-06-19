#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "==> Terraform fmt"
terraform fmt -recursive "${ROOT_DIR}/terraform"

echo "==> Terraform validate (dev)"
pushd "${ROOT_DIR}/terraform/environments/dev" >/dev/null
terraform init -backend=false >/dev/null
terraform validate
popd >/dev/null

echo "==> Terraform validate (prod)"
pushd "${ROOT_DIR}/terraform/environments/prod" >/dev/null
terraform init -backend=false >/dev/null
terraform validate
popd >/dev/null

if command -v ansible-lint >/dev/null 2>&1; then
  echo "==> Ansible lint"
  pushd "${ROOT_DIR}/ansible" >/dev/null
  ansible-lint playbooks/site.yml
  popd >/dev/null
else
  echo "ansible-lint not installed; skipping"
fi

echo "Validation complete."

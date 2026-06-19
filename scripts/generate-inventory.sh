#!/usr/bin/env bash
set -euo pipefail

ENVIRONMENT="${1:-dev}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TF_DIR="${ROOT_DIR}/terraform/environments/${ENVIRONMENT}"
OUT_DIR="${ROOT_DIR}/ansible/inventory/dynamic"
OUT_FILE="${OUT_DIR}/hosts.ini"
GROUP_VARS="${ROOT_DIR}/ansible/group_vars/all.yml"

if [[ ! -d "${TF_DIR}" ]]; then
  echo "Unknown environment: ${ENVIRONMENT}" >&2
  exit 1
fi

mkdir -p "${OUT_DIR}"

pushd "${TF_DIR}" >/dev/null

ALB_DNS="$(terraform output -raw alb_dns_name)"
RDS_ENDPOINT="$(terraform output -raw rds_endpoint)"
DB_SECRET_ARN="$(terraform output -raw db_master_secret_arn)"
APP_SECRET_ARN="$(terraform output -raw app_secret_arn)"
APP_LOGS_BUCKET="$(terraform output -raw app_logs_bucket)"
AWS_REGION="$(terraform output -raw aws_region)"
ASG_NAME="$(terraform output -raw autoscaling_group_name)"
VPC_ID="$(terraform output -raw vpc_id)"

popd >/dev/null

INSTANCE_IDS="$(aws autoscaling describe-auto-scaling-groups \
  --auto-scaling-group-names "${ASG_NAME}" \
  --region "${AWS_REGION}" \
  --query 'AutoScalingGroups[0].Instances[?LifecycleState==`InService`].InstanceId' \
  --output text)"

if [[ -z "${INSTANCE_IDS}" || "${INSTANCE_IDS}" == "None" ]]; then
  echo "No in-service instances found in ASG ${ASG_NAME}" >&2
  exit 1
fi

{
  echo "[webservers]"
  for INSTANCE_ID in ${INSTANCE_IDS}; do
    PRIVATE_IP="$(aws ec2 describe-instances \
      --instance-ids "${INSTANCE_ID}" \
      --region "${AWS_REGION}" \
      --query 'Reservations[0].Instances[0].PrivateIpAddress' \
      --output text)"
    echo "${PRIVATE_IP} ansible_host=${PRIVATE_IP} instance_id=${INSTANCE_ID}"
  done
  echo
  echo "[webservers:vars]"
  echo "environment=${ENVIRONMENT}"
  echo "aws_region=${AWS_REGION}"
  echo "alb_dns_name=${ALB_DNS}"
  echo "rds_endpoint=${RDS_ENDPOINT}"
  echo "db_master_secret_arn=${DB_SECRET_ARN}"
  echo "app_secret_arn=${APP_SECRET_ARN}"
  echo "app_logs_bucket=${APP_LOGS_BUCKET}"
} > "${OUT_FILE}"

cat > "${GROUP_VARS}" <<YAML
---
ansible_user: ubuntu
app_port: 8080
app_name: demo-app
environment: ${ENVIRONMENT}
aws_region: ${AWS_REGION}
alb_dns_name: ${ALB_DNS}
rds_endpoint: ${RDS_ENDPOINT}
db_master_secret_arn: ${DB_SECRET_ARN}
app_secret_arn: ${APP_SECRET_ARN}
app_logs_bucket: ${APP_LOGS_BUCKET}
YAML

echo "Generated ${OUT_FILE}"
echo "ALB URL: http://${ALB_DNS}"

output "db_master_secret_arn" {
  description = "ARN of the RDS master credentials secret."
  value       = aws_secretsmanager_secret.db_master.arn
}

output "db_master_secret_id" {
  description = "ID of the RDS master credentials secret."
  value       = aws_secretsmanager_secret.db_master.id
}

output "app_secret_arn" {
  description = "ARN of the application configuration secret."
  value       = aws_secretsmanager_secret.app.arn
}

output "db_master_password" {
  description = "Generated RDS master password (sensitive)."
  value       = random_password.db_master.result
  sensitive   = true
}

output "secret_arns" {
  description = "All secret ARNs for IAM policies."
  value = [
    aws_secretsmanager_secret.db_master.arn,
    aws_secretsmanager_secret.app.arn,
  ]
}

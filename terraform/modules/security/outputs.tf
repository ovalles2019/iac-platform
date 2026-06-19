output "alb_security_group_id" {
  description = "Security group ID for the ALB."
  value       = aws_security_group.alb.id
}

output "web_security_group_id" {
  description = "Security group ID for web instances."
  value       = aws_security_group.web.id
}

output "rds_security_group_id" {
  description = "Security group ID for RDS."
  value       = aws_security_group.rds.id
}

output "secrets_endpoint_security_group_id" {
  description = "Security group ID for Secrets Manager VPC endpoint."
  value       = aws_security_group.secrets_endpoint.id
}

output "vpc_id" {
  value = module.networking.vpc_id
}

output "alb_dns_name" {
  description = "Public URL for the application load balancer."
  value       = module.compute.alb_dns_name
}

output "rds_endpoint" {
  description = "RDS PostgreSQL endpoint."
  value       = module.storage.rds_endpoint
}

output "app_assets_bucket" {
  value = module.storage.app_assets_bucket_name
}

output "app_logs_bucket" {
  value = module.storage.app_logs_bucket_name
}

output "db_master_secret_arn" {
  value = module.secrets.db_master_secret_arn
}

output "app_secret_arn" {
  value = module.secrets.app_secret_arn
}

output "autoscaling_group_name" {
  value = module.compute.autoscaling_group_name
}

output "aws_region" {
  value = var.aws_region
}

output "environment" {
  value = var.environment
}

output "private_subnet_ids" {
  value = module.networking.private_subnet_ids
}

output "web_security_group_id" {
  value = module.security.web_security_group_id
}

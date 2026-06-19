output "app_assets_bucket_name" {
  description = "S3 bucket name for application assets."
  value       = aws_s3_bucket.app_assets.id
}

output "app_assets_bucket_arn" {
  description = "S3 bucket ARN for application assets."
  value       = aws_s3_bucket.app_assets.arn
}

output "app_logs_bucket_name" {
  description = "S3 bucket name for application logs."
  value       = aws_s3_bucket.app_logs.id
}

output "app_logs_bucket_arn" {
  description = "S3 bucket ARN for application logs."
  value       = aws_s3_bucket.app_logs.arn
}

output "rds_endpoint" {
  description = "RDS endpoint hostname."
  value       = aws_db_instance.main.address
}

output "rds_port" {
  description = "RDS port."
  value       = aws_db_instance.main.port
}

output "rds_identifier" {
  description = "RDS instance identifier."
  value       = aws_db_instance.main.id
}

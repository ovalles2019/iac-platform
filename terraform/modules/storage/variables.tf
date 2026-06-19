variable "name_prefix" {
  description = "Prefix for resource names."
  type        = string
}

variable "account_id" {
  description = "AWS account ID for globally unique bucket names."
  type        = string
}

variable "data_subnet_ids" {
  description = "Subnet IDs for the RDS subnet group."
  type        = list(string)
}

variable "rds_security_group_id" {
  description = "Security group ID for RDS."
  type        = string
}

variable "db_name" {
  description = "Initial database name."
  type        = string
}

variable "db_username" {
  description = "Master database username."
  type        = string
}

variable "db_password" {
  description = "Master database password."
  type        = string
  sensitive   = true
}

variable "engine_version" {
  description = "PostgreSQL engine version."
  type        = string
  default     = "16.4"
}

variable "instance_class" {
  description = "RDS instance class."
  type        = string
}

variable "allocated_storage" {
  description = "Initial allocated storage in GB."
  type        = number
}

variable "max_allocated_storage" {
  description = "Maximum autoscaling storage in GB."
  type        = number
}

variable "multi_az" {
  description = "Enable Multi-AZ deployment."
  type        = bool
}

variable "deletion_protection" {
  description = "Enable deletion protection."
  type        = bool
}

variable "skip_final_snapshot" {
  description = "Skip final snapshot on destroy."
  type        = bool
}

variable "backup_retention_period" {
  description = "Backup retention period in days."
  type        = number
}

variable "performance_insights_enabled" {
  description = "Enable Performance Insights."
  type        = bool
  default     = false
}

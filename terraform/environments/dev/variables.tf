variable "project_name" {
  description = "Project name used in resource naming."
  type        = string
  default     = "iac-platform"
}

variable "environment" {
  description = "Environment name."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "AWS region."
  type        = string
  default     = "us-east-1"
}

variable "vpc_cidr" {
  description = "VPC CIDR block."
  type        = string
  default     = "10.10.0.0/16"
}

variable "az_count" {
  description = "Number of AZs."
  type        = number
  default     = 2
}

variable "nat_gateway_count" {
  description = "Number of NAT gateways."
  type        = number
  default     = 1
}

variable "allowed_cidr_blocks" {
  description = "CIDR blocks allowed to reach the ALB."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "admin_cidr_blocks" {
  description = "CIDR blocks allowed SSH access to web instances."
  type        = list(string)
}

variable "ssh_key_name" {
  description = "Existing EC2 key pair name for SSH/Ansible."
  type        = string
}

variable "app_port" {
  description = "Application port on web instances."
  type        = number
  default     = 8080
}

variable "health_check_path" {
  description = "ALB health check path."
  type        = string
  default     = "/"
}

variable "db_username" {
  description = "RDS master username."
  type        = string
  default     = "appadmin"
}

variable "db_name" {
  description = "Default database name."
  type        = string
  default     = "appdb"
}

variable "db_engine_version" {
  description = "PostgreSQL engine version."
  type        = string
  default     = "16.4"
}

variable "db_instance_class" {
  description = "RDS instance class."
  type        = string
  default     = "db.t4g.micro"
}

variable "db_allocated_storage" {
  description = "Initial RDS storage in GB."
  type        = number
  default     = 20
}

variable "db_max_allocated_storage" {
  description = "Maximum RDS autoscaling storage in GB."
  type        = number
  default     = 50
}

variable "db_multi_az" {
  description = "Enable Multi-AZ for RDS."
  type        = bool
  default     = false
}

variable "db_deletion_protection" {
  description = "Enable RDS deletion protection."
  type        = bool
  default     = false
}

variable "db_skip_final_snapshot" {
  description = "Skip RDS final snapshot on destroy."
  type        = bool
  default     = true
}

variable "db_backup_retention_period" {
  description = "RDS backup retention in days."
  type        = number
  default     = 1
}

variable "db_performance_insights_enabled" {
  description = "Enable RDS Performance Insights."
  type        = bool
  default     = false
}

variable "ec2_instance_type" {
  description = "EC2 instance type for web tier."
  type        = string
  default     = "t3.micro"
}

variable "ec2_root_volume_size" {
  description = "Root EBS volume size in GB."
  type        = number
  default     = 20
}

variable "asg_desired_capacity" {
  description = "Desired ASG capacity."
  type        = number
  default     = 1
}

variable "asg_min_size" {
  description = "Minimum ASG size."
  type        = number
  default     = 1
}

variable "asg_max_size" {
  description = "Maximum ASG size."
  type        = number
  default     = 2
}

variable "scale_up_cpu_threshold" {
  description = "CPU threshold to scale up."
  type        = number
  default     = 70
}

variable "scale_down_cpu_threshold" {
  description = "CPU threshold to scale down."
  type        = number
  default     = 30
}

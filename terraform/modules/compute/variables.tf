variable "name_prefix" {
  description = "Prefix for resource names."
  type        = string
}

variable "environment" {
  description = "Environment name."
  type        = string
}

variable "vpc_id" {
  description = "VPC ID."
  type        = string
}

variable "public_subnet_ids" {
  description = "Public subnet IDs for the ALB."
  type        = list(string)
}

variable "private_subnet_ids" {
  description = "Private subnet IDs for the ASG."
  type        = list(string)
}

variable "alb_security_group_id" {
  description = "Security group ID for the ALB."
  type        = string
}

variable "web_security_group_id" {
  description = "Security group ID for web instances."
  type        = string
}

variable "instance_profile_name" {
  description = "IAM instance profile for EC2 instances."
  type        = string
}

variable "ssh_key_name" {
  description = "EC2 key pair name for SSH access."
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type."
  type        = string
}

variable "root_volume_size" {
  description = "Root EBS volume size in GB."
  type        = number
  default     = 20
}

variable "desired_capacity" {
  description = "Desired ASG capacity."
  type        = number
}

variable "min_size" {
  description = "Minimum ASG size."
  type        = number
}

variable "max_size" {
  description = "Maximum ASG size."
  type        = number
}

variable "app_port" {
  description = "Application port."
  type        = number
  default     = 8080
}

variable "health_check_path" {
  description = "ALB health check path."
  type        = string
  default     = "/health"
}

variable "scale_up_cpu_threshold" {
  description = "CPU threshold to trigger scale up."
  type        = number
  default     = 70
}

variable "scale_down_cpu_threshold" {
  description = "CPU threshold to trigger scale down."
  type        = number
  default     = 30
}

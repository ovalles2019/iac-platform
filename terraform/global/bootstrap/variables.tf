variable "project_name" {
  description = "Project name used in resource naming."
  type        = string
  default     = "iac-platform"
}

variable "aws_region" {
  description = "AWS region for the remote state bucket."
  type        = string
  default     = "us-east-1"
}

variable "aws_account_id" {
  description = "AWS account ID (used to ensure globally unique S3 bucket name)."
  type        = string
}

variable "name_prefix" {
  description = "Prefix for resource names."
  type        = string
}

variable "secret_arns" {
  description = "ARNs of Secrets Manager secrets EC2 instances may read."
  type        = list(string)
}

variable "kms_key_arns" {
  description = "KMS key ARNs used to encrypt secrets."
  type        = list(string)
  default     = []
}

variable "app_logs_bucket_arn" {
  description = "ARN of the S3 bucket used for application logs."
  type        = string
}

output "ec2_instance_profile_name" {
  description = "IAM instance profile name for EC2 instances."
  value       = aws_iam_instance_profile.ec2.name
}

output "ec2_role_arn" {
  description = "IAM role ARN attached to EC2 instances."
  value       = aws_iam_role.ec2.arn
}

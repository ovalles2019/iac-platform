terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

data "aws_caller_identity" "current" {}

locals {
  name_prefix = "${var.project_name}-${var.environment}"
  common_tags = {
    Project     = var.project_name
    Environment = var.environment
  }
}

module "networking" {
  source = "../../modules/networking"

  name_prefix       = local.name_prefix
  aws_region        = var.aws_region
  vpc_cidr          = var.vpc_cidr
  az_count          = var.az_count
  nat_gateway_count = var.nat_gateway_count
}

module "security" {
  source = "../../modules/security"

  name_prefix         = local.name_prefix
  vpc_id              = module.networking.vpc_id
  vpc_cidr            = module.networking.vpc_cidr
  app_port            = var.app_port
  allowed_cidr_blocks = var.allowed_cidr_blocks
  admin_cidr_blocks   = var.admin_cidr_blocks
}

resource "aws_vpc_endpoint" "secretsmanager" {
  vpc_id              = module.networking.vpc_id
  service_name        = "com.amazonaws.${var.aws_region}.secretsmanager"
  vpc_endpoint_type   = "Interface"
  subnet_ids          = module.networking.private_subnet_ids
  security_group_ids  = [module.security.secrets_endpoint_security_group_id]
  private_dns_enabled = true

  tags = {
    Name = "${local.name_prefix}-secretsmanager-endpoint"
  }
}

module "secrets" {
  source = "../../modules/secrets"

  name_prefix = local.name_prefix
  environment = var.environment
  db_username = var.db_username
  db_name     = var.db_name
}

module "storage" {
  source = "../../modules/storage"

  name_prefix                  = local.name_prefix
  account_id                   = data.aws_caller_identity.current.account_id
  data_subnet_ids              = module.networking.data_subnet_ids
  rds_security_group_id        = module.security.rds_security_group_id
  db_name                      = var.db_name
  db_username                  = var.db_username
  db_password                  = module.secrets.db_master_password
  engine_version               = var.db_engine_version
  instance_class               = var.db_instance_class
  allocated_storage            = var.db_allocated_storage
  max_allocated_storage        = var.db_max_allocated_storage
  multi_az                     = var.db_multi_az
  deletion_protection          = var.db_deletion_protection
  skip_final_snapshot          = var.db_skip_final_snapshot
  backup_retention_period      = var.db_backup_retention_period
  performance_insights_enabled = var.db_performance_insights_enabled
}

resource "aws_secretsmanager_secret_version" "db_master" {
  secret_id = module.secrets.db_master_secret_id

  secret_string = jsonencode({
    username = var.db_username
    password = module.secrets.db_master_password
    engine   = "postgres"
    host     = module.storage.rds_endpoint
    port     = module.storage.rds_port
    dbname   = var.db_name
  })

  depends_on = [module.storage]
}

module "iam" {
  source = "../../modules/iam"

  name_prefix         = local.name_prefix
  secret_arns         = module.secrets.secret_arns
  app_logs_bucket_arn = module.storage.app_logs_bucket_arn
}

module "compute" {
  source = "../../modules/compute"

  name_prefix              = local.name_prefix
  environment              = var.environment
  vpc_id                   = module.networking.vpc_id
  public_subnet_ids        = module.networking.public_subnet_ids
  private_subnet_ids       = module.networking.private_subnet_ids
  alb_security_group_id    = module.security.alb_security_group_id
  web_security_group_id    = module.security.web_security_group_id
  instance_profile_name    = module.iam.ec2_instance_profile_name
  ssh_key_name             = var.ssh_key_name
  instance_type            = var.ec2_instance_type
  root_volume_size         = var.ec2_root_volume_size
  desired_capacity         = var.asg_desired_capacity
  min_size                 = var.asg_min_size
  max_size                 = var.asg_max_size
  app_port                 = var.app_port
  health_check_path        = var.health_check_path
  scale_up_cpu_threshold   = var.scale_up_cpu_threshold
  scale_down_cpu_threshold = var.scale_down_cpu_threshold
}

resource "random_password" "db_master" {
  length           = 32
  special          = true
  override_special = "!#$%&*()-_=+[]{}<>:?"
}

resource "aws_secretsmanager_secret" "db_master" {
  name                    = "${var.name_prefix}/rds/postgresql/master"
  recovery_window_in_days = var.recovery_window_in_days

  tags = {
    Name = "${var.name_prefix}-rds-master-secret"
  }
}

resource "aws_secretsmanager_secret" "app" {
  name                    = "${var.name_prefix}/app/config"
  recovery_window_in_days = var.recovery_window_in_days

  tags = {
    Name = "${var.name_prefix}-app-secret"
  }
}

resource "aws_secretsmanager_secret_version" "app" {
  secret_id = aws_secretsmanager_secret.app.id

  secret_string = jsonencode({
    app_env     = var.environment
    secret_note = "Replace this placeholder with real application secrets after deploy."
  })

  lifecycle {
    ignore_changes = [secret_string]
  }
}

SHELL := /bin/bash
ROOT := $(shell pwd)
ENV ?= dev
TF_DIR := $(ROOT)/terraform/environments/$(ENV)
BACKEND_CONFIG := $(TF_DIR)/backend.hcl

.PHONY: help bootstrap init plan apply destroy inventory configure validate

help:
	@echo "Targets:"
	@echo "  bootstrap    Create remote state bucket and lock table (once)"
	@echo "  init         terraform init for ENV=$(ENV)"
	@echo "  plan         terraform plan for ENV=$(ENV)"
	@echo "  apply        terraform apply for ENV=$(ENV)"
	@echo "  destroy      terraform destroy for ENV=$(ENV)"
	@echo "  inventory    Generate Ansible inventory from Terraform outputs"
	@echo "  configure    Run Ansible site playbook"
	@echo "  validate     Run fmt/validate checks"

bootstrap:
	cd terraform/global/bootstrap && terraform init && terraform apply

init:
	@test -f $(BACKEND_CONFIG) || (echo "Create $(BACKEND_CONFIG) from backend.hcl.example first" && exit 1)
	cd $(TF_DIR) && terraform init -backend-config=backend.hcl

plan: init
	cd $(TF_DIR) && terraform plan

apply: init
	cd $(TF_DIR) && terraform apply

destroy: init
	cd $(TF_DIR) && terraform destroy

inventory:
	chmod +x scripts/generate-inventory.sh
	./scripts/generate-inventory.sh $(ENV)

configure: inventory
	cd ansible && ansible-playbook -i inventory/dynamic/hosts.ini playbooks/site.yml

validate:
	chmod +x scripts/validate.sh
	./scripts/validate.sh

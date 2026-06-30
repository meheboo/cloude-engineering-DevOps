# Cloud Engineer Assignment

## Project Overview

This project demonstrates the deployment of a simple Node.js Express application on AWS using Terraform as Infrastructure as Code (IaC). The infrastructure is provisioned on an Amazon EC2 instance, and the project includes a basic GitHub Actions CI workflow.

---

## GitHub Repository

Repository:

```text
https://github.com/meheboo/cloude-engineering-DevOps
```

---

## Technologies Used

- AWS EC2 (Amazon Linux 2023)
- Terraform
- Node.js
- Express.js
- Git
- GitHub
- GitHub Actions

---

## Architecture Diagram

![Architecture Diagram](architecture.png)

---

## Project Structure

```text
cloude-engineering-DevOps/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── app/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── terraform/
│   ├── provider.tf
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   ├── terraform.tfvars
│   └── .terraform.lock.hcl
│
├── architecture.png
└── README.md
```

---

## Prerequisites

Before running this project, install the following:

- AWS CLI
- Terraform
- Git
- Node.js
- AWS Account

---

## Infrastructure

Terraform provisions the following AWS resources:

- Amazon EC2 Instance
- Security Group
- Amazon Linux 2023 AMI

### Security Group Rules

| Port | Protocol | Purpose |
|------|----------|---------|
| 22 | TCP | SSH |
| 3000 | TCP | Node.js Application |

---

## Deployment Steps

### 1. Clone the Repository

```bash
git clone https://github.com/meheboo/cloude-engineering-DevOps.git
```

### 2. Navigate to Terraform

```bash
cd cloude-engineering-DevOps/terraform
```

### 3. Initialize Terraform

```bash
terraform init
```

### 4. Validate Configuration

```bash
terraform validate
```

### 5. Review the Execution Plan

```bash
terraform plan
```

### 6. Provision Infrastructure

```bash
terraform apply
```

### 7. Connect to EC2

```bash
ssh -i cloud-engineer-key-1.pem ec2-user@<PUBLIC_IP>
```

### 8. Deploy the Application

```bash
git clone https://github.com/meheboo/cloude-engineering-DevOps.git

cd cloude-engineering-DevOps/app

npm install

npm start
```

---

## Application URLs

Home Page

```text
http://65.2.37.63:3000
```

Health Check

```text
http://65.2.37.63:3000/health
```

---

## CI/CD Pipeline

GitHub Actions is configured to:

- Trigger automatically on every push to the `main` branch.
- Check out the latest source code.
- Set up the Node.js environment.
- Install project dependencies.
- Verify the application.

Workflow file:

```text
.github/workflows/deploy.yml
```

---

## Design Decisions

- Used Terraform to manage infrastructure as code.
- Hosted the application on an Amazon EC2 instance.
- Used a Security Group to allow SSH and application traffic.
- Kept the architecture simple for easier deployment and maintenance.
- Used GitHub for source code management.
- Added GitHub Actions for basic CI automation.

---

## Trade-offs

- Used a single EC2 instance instead of Auto Scaling.
- Did not use a Load Balancer to keep the infrastructure simple.
- No managed database (RDS) was required for this application.
- Manual deployment to EC2 instead of a fully automated deployment pipeline.

---

## Cost Awareness

- Uses a **t2.micro** EC2 instance (Free Tier eligible where applicable).
- Single EC2 instance keeps infrastructure costs low.
- No Load Balancer, NAT Gateway, or Auto Scaling Groups.
- No managed database service, reducing operational cost.
- Uses only the minimum AWS resources required for this assignment.

---

## Future Improvements

- Configure Nginx as a reverse proxy.
- Run the application using PM2.
- Fully automate deployment using GitHub Actions and SSH.
- Add HTTPS using AWS Certificate Manager and a Load Balancer.
- Containerize the application using Docker.

---

## Author

**Maibub Patel**

Cloud Engineer Assignment

GitHub:

```text
https://github.com/meheboo/cloude-engineering-DevOps
```
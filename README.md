

# Task 1: Automate Code Deployment Using CI/CD Pipeline

 1. Project Overview

This project demonstrates how to automate the build and deployment process of a Node.js web application using GitHub Actions and Docker.
The main objective is to create a CI/CD pipeline that automatically tests the application, builds a Docker image, and pushes the image to Docker Hub whenever new code is pushed to the main branch of the GitHub repository.

2. Objective

To implement an automated CI/CD pipeline using GitHub Actions to simplify the application build and deployment workflow.

3. Tools and Technologies Used

- Node.js: To develop and run the web application.
- Git: To manage source code.
- GitHub: To store and manage the project repository.
- GitHub Actions: To automate the CI/CD pipeline.
- Docker: To containerize the Node.js application.
- Docker Hub: To store and manage Docker images.
- VS Code:To write and manage project files.
- PowerShell: To execute commands on Windows.

 4. Project Structure


nodejs-demo-app/
│
├── app.js
├── app.test.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .gitignore
├── README.md
│
└── .github/
    └── workflows/
        └── main.yml

5. Implementation Steps

Step 1: Create a Node.js Application

Created a simple web application using Node.js that displays a welcome message when accessed through a browser.

 Step 2: Test the Application

Installed the required dependencies and executed the application locally to verify that it works correctly.

 Step 3: Create a Dockerfile

Created a Dockerfile to containerize the Node.js application.

The Dockerfile defines:
- Base Node.js image.
- Working directory.
- Dependency installation.
- Application files.
- Application port.
- Startup command.

Step 4: Build and Run Docker Image

Built a Docker image using the Docker build command and ran the application inside a Docker container.

Step 5: Create GitHub Repository

Created a GitHub repository and pushed the application source code using Git commands.

 Step 6: Configure GitHub Secrets

Configured Docker Hub username and access token as GitHub repository secrets to securely authenticate with Docker Hub.

 Step 7: Configure GitHub Actions

Created a workflow file at:

`.github/workflows/main.yml`

Configured the workflow to execute automatically whenever code is pushed to the main branch.

 Step 8: Automate the CI/CD Pipeline

The GitHub Actions workflow performs the following operations:

1. Checkout the source code.
2. Set up Node.js.
3. Install dependencies.
4. Execute application tests.
5. Login to Docker Hub.
6. Build the Docker image.
7. Push the Docker image to Docker Hub.

 6. CI/CD Workflow


Developer
    |
    v
Write Application Code
    |
    v
Push Code to GitHub
    |
    v
GitHub Actions Triggered
    |
    v
Install Dependencies
    |
    v
Run Application Tests
    |
    v
Build Docker Image
    |
    v
Push Image to Docker Hub
    |
    v
Pipeline Completed


 7. GitHub Actions Workflow

The CI/CD configuration is maintained in:

`.github/workflows/main.yml`

The workflow automatically executes the build, test, and Docker image publishing process whenever changes are pushed to the main branch.

 8. Project Outcome

Successfully implemented an automated CI/CD pipeline for a Node.js application using GitHub Actions and Docker.

The pipeline automates application testing, Docker image creation, and image publishing to Docker Hub, reducing manual intervention in the build process.

 9. Project Deliverables

- Node.js application source code.
- Dockerfile.
- GitHub Actions YAML workflow.
- GitHub repository.
- Docker Hub repository containing the built image.
- Project screenshots.
- README documentation.

 10. Conclusion

This project provides practical experience in CI/CD automation, Git version control, application testing, Docker containerization, and automated Docker image publishing using GitHub Actions.

It demonstrates how developers can automate repetitive software build and delivery tasks through a CI/CD pipeline.


It demonstrates how developers can automate repetitive software build and delivery tasks through a CI/CD pipeline.

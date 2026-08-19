# DevOps Docker Task

## Student Information
Name: Mehreen Intizar
Student ID: 2329165
Course: DevOps

## Application Description
A simple Node.js web application (built using the built-in `http` module,
no external dependencies) that displays the student's name, student ID,
course name, and a message confirming it is running inside a Docker
container.

## Technologies Used
- Git
- GitHub
- Docker
- Docker Hub
- Node.js

## Dockerfile Explanation
- `FROM node:20-alpine` — uses a lightweight official Node.js 20 image as the base.
- `WORKDIR /app` — sets `/app` as the working directory inside the container.
- `COPY package*.json ./` — copies package files first so dependency installation can be cached separately from source code.
- `RUN npm install` — installs any dependencies listed in package.json.
- `COPY . .` — copies the rest of the application source code into the container.
- `EXPOSE 3000` — documents that the container listens on port 3000.
- `CMD ["npm", "start"]` — the command that runs when the container starts, launching the server.

## Docker Commands
```bash
# Build the image
docker build -t <dockerhub-username>/devops-task:v1 .

# Run the container
docker run -d -p 3000:3000 --name devops-task <dockerhub-username>/devops-task:v1

# Check running containers
docker ps

# View logs
docker logs devops-task

# Inspect container details
docker inspect devops-task

# Login to Docker Hub
docker login

# Tag the image (if not already tagged during build)
docker tag devops-task <dockerhub-username>/devops-task:v1

# Push to Docker Hub
docker push <dockerhub-username>/devops-task:v1

# Pull from Docker Hub (verification)
docker pull <dockerhub-username>/devops-task:v1
```

## Docker Hub
Docker Hub Repository: https://hub.docker.com/r/<dockerhub-username>/devops-task

## How to Run
```bash
docker pull <dockerhub-username>/devops-task:v1
docker run -d -p 3000:3000 --name devops-task <dockerhub-username>/devops-task:v1
```
Then open http://localhost:3000 in your browser.

## Screenshots
1. GitHub repository
2. Dockerfile
3. Docker image (docker images)
4. Running container (docker ps)
5. Application in browser
6. Docker Hub repository
7. Docker pull and run from Docker Hub

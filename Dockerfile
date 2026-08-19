# Use a small, official Node.js base image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files first (better layer caching)
COPY package*.json ./

# Install dependencies (none required here, but kept for standard workflow)
RUN npm install

# Copy the rest of the application source code
COPY . .

# Tell Docker which port the app listens on
EXPOSE 3000

# Command to run when the container starts
CMD ["npm", "start"]

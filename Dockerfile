# Use the official Node.js 20 image based on Alpine Linux for a smaller footprint
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first to leverage Docker cache
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the application
RUN npm run build

# Expose the standard port (Cloud Run sets the PORT env var, typically overriding to 8080)
EXPOSE 3000

# Start the application using the start script defined in package.json
CMD ["npm", "start"]

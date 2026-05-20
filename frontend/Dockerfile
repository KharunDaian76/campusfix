# ============================================================
# CampusFix Frontend - Dockerfile
#
# Builds a small Node.js image that runs the Vite dev server
# for the React app. Beginner friendly: every important step
# has a comment.
# ============================================================

# 1) Base image - Node.js 20 on the small Alpine Linux.
FROM node:20-alpine

# 2) Working directory inside the container.
WORKDIR /app

# 3) Copy ONLY package files first so "npm install" can be cached
#    by Docker. If only source code changes, the install step
#    won't run again, which keeps rebuilds fast.
COPY package*.json ./

# 4) Install frontend dependencies (React, Vite, React Router, etc.).
RUN npm install

# 5) Copy the rest of the frontend source code into the image.
COPY . .

# 6) Document the port the Vite dev server uses (5173).
#    The real port mapping is done in docker-compose.yml.
EXPOSE 5173

# 7) Start the Vite dev server.
#    Vite is configured (in vite.config.js) with host: true so it
#    accepts connections from outside the container.
CMD ["npm", "run", "dev"]

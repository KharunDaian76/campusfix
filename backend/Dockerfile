# ============================================================
# CampusFix Backend - Dockerfile
#
# Builds a small Node.js image that runs the Express API.
# Beginner friendly: every important step has a comment.
# ============================================================

# 1) Base image
#    We use Node.js 20 on Alpine Linux.
#    "alpine" is a tiny Linux distribution, so the image stays small.
FROM node:20-alpine

# 2) Working directory inside the container.
#    All following commands run from /app.
WORKDIR /app

# 3) Copy ONLY package.json (and package-lock.json if present) first.
#    Docker caches each step. By copying these files before the rest
#    of the code, "npm install" only re-runs when dependencies change.
COPY package*.json ./

# 4) Install backend dependencies.
RUN npm install

# 5) Copy the rest of the backend source code into the image.
COPY . .

# 6) Document the port the app listens on.
#    EXPOSE is informational - the real port mapping is done in
#    docker-compose.yml ("5000:5000").
EXPOSE 5000

# 7) Default command - start the Express server.
CMD ["npm", "start"]

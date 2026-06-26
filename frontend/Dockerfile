# Phase 4: Containerizing the Frontend (Multi-Stage Build)

# --- STAGE 1: Build the Angular App ---
# We need a Node environment to run 'npm run build'
# FROM node:20-alpine AS builder
# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .
# RUN npm run build --configuration=production

# --- STAGE 2: Serve with NGINX ---
# We don't need Node.js to serve static HTML/JS files, Nginx is much faster and lighter!
# FROM nginx:alpine

# 1. Copy the compiled files from the 'builder' stage into Nginx's public folder
# COPY --from=builder /app/dist/frontend/browser /usr/share/nginx/html

# 2. Expose port 80
# EXPOSE 80

# 3. Nginx starts automatically, so no CMD is strictly needed, but it's good practice:
# CMD ["nginx", "-g", "daemon off;"]

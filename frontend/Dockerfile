# Use official Node image for building
FROM node:18 AS build

WORKDIR /app

COPY package*.json ./
COPY frontend/package*.json ./frontend/

RUN npm install && cd frontend && npm install && npm run build

# Use lightweight nginx for serving
FROM nginx:alpine

# Copy built frontend
COPY --from=build /app/frontend/dist /usr/share/nginx/html

# Copy nginx config
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]

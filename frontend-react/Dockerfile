
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

COPY frontend-react/package*.json ./

RUN npm ci

COPY frontend-react/ ./

RUN npm run build

# Stage 2: Serve React with Nginx
FROM nginx:alpine

COPY frontend-react/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

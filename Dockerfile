# build stage
FROM node:22-alpine AS build-stage
ENV NPM_CONFIG_LOGLEVEL=warn \
    CI=true \
    NODE_OPTIONS=--max-old-space-size=4096 \n    VITE_VERCEL_ENV=production
WORKDIR /app
RUN npm install -g pnpm@9.11.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm i --frozen-lockfile
COPY . .
RUN pnpm exec vite build

# production stage
FROM nginx:stable-alpine AS production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ > /dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]

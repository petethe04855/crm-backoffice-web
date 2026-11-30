# syntax=docker/dockerfile:1

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules

ARG NEXT_PUBLIC_BACKOFFICE_API_URL=""
ENV NEXT_PUBLIC_BACKOFFICE_API_URL=$NEXT_PUBLIC_BACKOFFICE_API_URL
ARG NEXT_PUBLIC_ERP_API_URL=""
ENV NEXT_PUBLIC_ERP_API_URL=$NEXT_PUBLIC_ERP_API_URL

COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=8092 \
    HOSTNAME=0.0.0.0

RUN addgroup -S nodejs -g 1001 \
    && adduser -S nextjs -u 1001 -G nodejs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 8092
CMD ["node", "server.js"]

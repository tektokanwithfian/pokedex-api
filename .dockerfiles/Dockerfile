# ---- Stage 1: Base ----
FROM node:22-alpine AS base

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile


# ---- Stage 2: Builder ----
FROM node:22-alpine AS builder
WORKDIR /usr/src/app

COPY --from=base /usr/src/app/node_modules ./node_modules
COPY prisma ./prisma/

RUN ./node_modules/.bin/prisma generate

COPY . .

RUN npm install -g pnpm && pnpm build


# ---- Stage 3: Runner ----
FROM node:22-alpine

WORKDIR /usr/src/app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

COPY --from=base /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/prisma ./prisma

EXPOSE 8080

HEALTHCHECK --interval=30s \
  --timeout=5s \
  --start-period=10s \
  --retries=3 \
  CMD wget -q -O - http://localhost:8080/api/healthz || exit 1

CMD [ "node", "dist/server.js" ]
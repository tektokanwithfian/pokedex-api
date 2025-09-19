# ---- Stage 1: Dependencies ----
# Use a specific Node.js version for consistency
FROM node:22-alpine AS deps

# Set the working directory
WORKDIR /usr/src/app

# Install dependencies first to leverage Docker layer caching
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile


# ---- Stage 2: Builder ----
# Start from the deps stage to reuse the installed node_modules
FROM node:22-alpine AS builder
WORKDIR /usr/src/app

# Copy dependencies and the Prisma schema
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY prisma ./prisma/

# Generate the Prisma Client
# This is required for the TypeScript build to succeed
RUN ./node_modules/.bin/prisma generate

# Copy the rest of the application source code
COPY . .

# Build the TypeScript code into JavaScript
RUN npm install -g pnpm && pnpm build


# ---- Stage 3: Production ----
# Use a slim base image for a smaller final image size
FROM node:22-alpine

WORKDIR /usr/src/app

# Create a non-root user for security best practices
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Copy only the necessary production artifacts from the previous stages
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
# Copy the Prisma schema needed by the client at runtime
COPY --from=builder /usr/src/app/prisma ./prisma

# Expose the port the app will run on
EXPOSE 8080

# Healthcheck to ensure Kubernetes can monitor the container's health
# We'll add a health check endpoint later. For now, this is a placeholder.
# HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
#   CMD wget -q -O - http://localhost:8080/healthz || exit 1

# Command to run the application
CMD [ "node", "dist/server.js" ]
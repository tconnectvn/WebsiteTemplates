# ---- Build stage ----
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies (cached separately from source for faster rebuilds).
COPY package.json package-lock.json* ./
RUN npm install

# Copy source and build. `prebuild` regenerates the static images into /public.
COPY . .
RUN npm run build

# ---- Runtime stage ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# Next.js "standalone" output bundles only what's needed to run — no backend, no dev deps.
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]

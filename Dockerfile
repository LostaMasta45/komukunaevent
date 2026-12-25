# Multi-stage standalone production build for Komukuna Event (komukunabooth.web.id)
FROM node:22-bookworm-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG SITE_URL=https://komukunabooth.web.id
ENV NODE_ENV=production
ENV NEXT_OUTPUT=standalone
ENV SITE_URL=$SITE_URL

RUN node scripts/patch-next-font.cjs && npm run build

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV SITE_URL=https://komukunabooth.web.id

# Native sharp for fast, low-memory Next.js Image Optimization on VPS
RUN npm install --no-save --omit=dev sharp \
  && npm cache clean --force

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public

RUN mkdir -p /app/.next/cache /app/.next/server/route-cache \
  && chown -R node:node /app/.next/cache /app/.next/server/route-cache

USER node
EXPOSE 3000

CMD ["node", "server.js"]

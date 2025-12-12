FROM node:22-alpine AS base
ENV TURBO_TELEMETRY_DISABLED=1
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV NODE_ENV=production
WORKDIR /app
RUN corepack enable

FROM base AS prepare
RUN apk update
RUN apk add --no-cache libc6-compat build-base gcc autoconf automake zlib-dev libpng-dev vips-dev git
RUN pnpm add -g node-gyp
RUN pnpm config set fetch-retry-maxtimeout 600000
COPY . .
RUN pnpm dlx turbo prune @paul-krulic/backend --docker

FROM base AS builder
COPY --from=prepare /app/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=prepare /app/out/full/ .
RUN pnpm dlx turbo run build --filter=@paul-krulic/backend

# YOUR ARGS HERE

FROM base AS runner
RUN apk add --no-cache bash vips-dev
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/apps/backend/node_modules ./apps/backend/node_modules
COPY --from=builder --chown=node:node /app/apps/backend/dist ./apps/backend/dist
COPY --from=builder --chown=node:node /app/apps/backend/config ./apps/backend/config
COPY --from=builder --chown=node:node /app/apps/backend/database ./apps/backend/database
COPY --from=builder --chown=node:node /app/apps/backend/public ./apps/backend/public
COPY --from=builder --chown=node:node /app/apps/backend/favicon.png ./apps/backend/favicon.png

RUN chown -R node:node /app
USER node

EXPOSE 1337

CMD ["node", "apps/backend/dist/server.js"]

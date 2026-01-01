FROM node:22-alpine AS base
ENV TURBO_TELEMETRY_DISABLED=1
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV NODE_ENV=production
WORKDIR /app
RUN corepack enable
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0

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

FROM base AS runner
RUN apk add --no-cache bash vips-dev
COPY --from=builder --chown=node:node /app /app
# ensure uploads folder exists + is writable
RUN mkdir -p /app/apps/backend/public/uploads \
  && chown -R node:node /app/apps/backend/public

USER node
EXPOSE 1337

WORKDIR /app/apps/backend
CMD ["pnpm", "run", "start"]

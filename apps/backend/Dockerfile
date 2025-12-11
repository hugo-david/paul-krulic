FROM node:22-alpine AS build

# Install system dependencies for sharp and native modules
RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev vips-dev git > /dev/null 2>&1

# Install pnpm globally
RUN corepack enable

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /opt/

# Copy workspace files (needed for pnpm in monorepo)
COPY pnpm-workspace.yaml ./
COPY package.json pnpm-lock.yaml ./

# Copy backend package files
COPY apps/backend/package.json apps/backend/

# Install dependencies (production only)
RUN pnpm install --frozen-lockfile --prod --filter=@paul-krulic/backend...

# Copy backend source code
WORKDIR /opt/apps/backend
COPY apps/backend ./

# Build the application
RUN pnpm run build

# Creating final production image
FROM node:22-alpine

# Install runtime dependencies for sharp
RUN apk add --no-cache vips-dev

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.18.1 --activate

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /opt/

# Copy workspace and dependencies from build stage
COPY --from=build /opt/pnpm-workspace.yaml ./
COPY --from=build /opt/package.json ./
COPY --from=build /opt/pnpm-lock.yaml ./
COPY --from=build /opt/node_modules ./node_modules

# Copy backend app from build stage
WORKDIR /opt/apps/backend
COPY --from=build /opt/apps/backend ./

# Set correct permissions
RUN chown -R node:node /opt

# Switch to non-root user
USER node

# Expose Strapi port
EXPOSE 1337

# Start the application
CMD ["pnpm", "run", "start"]

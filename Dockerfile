# syntax=docker/dockerfile:1

# Stages:
#   base   Node 24 + pnpm, non-root user
#   deps   workspace dependencies from the lockfile
#   source deps + repository source
#   dev    Vite dev server with hot reload (port 5173)
#   test   type check, lint, unit/golden/content/pack tests
#   build  reproducible static build in apps/web/dist
#   serve  unprivileged nginx serving the build with CSP and security headers (port 8080)
#   e2e    Playwright browser tests: end-to-end, accessibility, network silence

ARG NODE_VERSION=24
ARG PNPM_VERSION=11.1.2
ARG PLAYWRIGHT_VERSION=1.66.0

# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS base
ARG PNPM_VERSION
ENV COREPACK_HOME=/opt/corepack \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    CI=true
RUN corepack enable \
 && corepack prepare pnpm@${PNPM_VERSION} --activate \
 && chmod -R a+rX /opt/corepack \
 && mkdir -p /app /pnpm/store \
 && chown -R node:node /app /pnpm
WORKDIR /app
USER node

# ---------------------------------------------------------------------------
FROM base AS deps
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY --chown=node:node apps/web/package.json apps/web/
COPY --chown=node:node packages/engine/package.json packages/engine/
COPY --chown=node:node packages/rules/package.json packages/rules/
COPY --chown=node:node calculators/package.json calculators/
RUN --mount=type=cache,id=arthashala-pnpm,target=/pnpm/store,uid=1000,gid=1000 \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

# ---------------------------------------------------------------------------
FROM deps AS source
COPY --chown=node:node . .

# ---------------------------------------------------------------------------
FROM source AS dev
EXPOSE 5173
CMD ["pnpm", "dev"]

# ---------------------------------------------------------------------------
FROM source AS test
CMD ["sh", "-c", "pnpm typecheck && pnpm lint && pnpm test"]

# ---------------------------------------------------------------------------
FROM source AS build
ARG SOURCE_DATE_EPOCH
ARG GIT_COMMIT
ARG GIT_TAG
ARG APP_BASE_PATH=/
ARG BUILD_CHANNEL=dev
ENV SOURCE_DATE_EPOCH=${SOURCE_DATE_EPOCH} \
    GIT_COMMIT=${GIT_COMMIT} \
    GIT_TAG=${GIT_TAG} \
    APP_BASE_PATH=${APP_BASE_PATH} \
    BUILD_CHANNEL=${BUILD_CHANNEL} \
    TZ=UTC \
    LC_ALL=C
RUN pnpm build

# ---------------------------------------------------------------------------
FROM nginxinc/nginx-unprivileged:1.29-alpine AS serve
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY docker/common-headers.conf /etc/nginx/snippets/common-headers.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

# ---------------------------------------------------------------------------
# The Playwright image pins browsers that match @playwright/test. Node 24 is
# copied in so the workspace's engines constraint holds regardless of the
# Node version the image ships.
FROM node:${NODE_VERSION}-bookworm-slim AS node-runtime

FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble AS e2e
ARG PNPM_VERSION
COPY --from=node-runtime /usr/local/bin/node /usr/local/bin/node
ENV CI=true \
    PLAYWRIGHT_BROWSERS_PATH=/ms-playwright \
    PATH=/usr/local/bin:$PATH
RUN npm install -g pnpm@${PNPM_VERSION} \
 && mkdir -p /app \
 && chown pwuser:pwuser /app
WORKDIR /app
USER pwuser
COPY --chown=pwuser:pwuser package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY --chown=pwuser:pwuser apps/web/package.json apps/web/
COPY --chown=pwuser:pwuser packages/engine/package.json packages/engine/
COPY --chown=pwuser:pwuser packages/rules/package.json packages/rules/
COPY --chown=pwuser:pwuser calculators/package.json calculators/
RUN pnpm install --frozen-lockfile
COPY --chown=pwuser:pwuser . .
CMD ["sh", "-c", "pnpm build && pnpm test:e2e"]

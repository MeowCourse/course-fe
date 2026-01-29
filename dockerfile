# syntax=docker/dockerfile:1.4

# ---- build ----
FROM node:20-alpine AS build
WORKDIR /app

# Bật verbose + log từng step
RUN set -x && echo "===> Copy package files"
COPY package*.json ./
RUN ls -l ./

RUN set -x && echo "===> Install deps"
RUN yarn

RUN set -x && echo "===> Copy tsconfig, nest-cli"
COPY tsconfig*.json nest-cli.json ./

RUN set -x && echo "===> Copy source"
COPY src ./src

RUN set -x && echo "===> Build project & prune dev deps (use .env secret)"
RUN --mount=type=secret,id=env \
    sh -c 'if [ -f /run/secrets/env ]; then cp /run/secrets/env .env; fi; \
    yarn build && yarn prune --production; \
    rm -f .env'

# ---- runtime ----
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=development
EXPOSE 3000

RUN set -x && echo "===> Create non-root user"
RUN adduser -D appuser && chown -R appuser /app

USER appuser

RUN set -x && echo "===> Copy node_modules and dist"
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

RUN set -x && echo "===> Ready to start app"
CMD ["node", "dist/main.js"]

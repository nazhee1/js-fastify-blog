FROM node:20-bookworm-slim AS deps
WORKDIR /app

COPY package*.json ./
RUN npm install

FROM deps AS build
WORKDIR /app

COPY . .
RUN npm run build

FROM build AS runner
WORKDIR /app

ENV NODE_ENV=production

EXPOSE 8080

CMD ["npm", "run", "start"]

FROM node:20-bookworm-slim AS production-deps
WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

FROM node:20-bookworm-slim AS production
WORKDIR /app

ENV NODE_ENV=production

COPY --from=production-deps /app/node_modules ./node_modules
COPY . .
COPY --from=build /app/dist ./dist

EXPOSE 8080

CMD ["npm", "run", "start"]

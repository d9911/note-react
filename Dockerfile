# Build the client
FROM docker.io/library/node:22-slim AS client
LABEL project=note-react
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Server that also gives out the built client
FROM docker.io/library/node:22-slim
LABEL project=note-react
WORKDIR /app/server
ENV NODE_ENV=production
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev
COPY server/ ./
COPY --from=client /app/client/dist /app/client/dist
USER node
EXPOSE 3003
CMD ["sh", "-c", "npx sequelize-cli db:migrate && exec node app.js"]

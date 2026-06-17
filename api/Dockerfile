FROM us-docker.pkg.dev/hasura-container-images/external-images/docker.io/library/node:20-alpine-stable

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
EXPOSE 3000
CMD ["node", "src/index.js"]
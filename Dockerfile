### Multi-stage Dockerfile to build React client and run Express server

# Stage 1: build client
FROM node:18 AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ .
ARG REACT_APP_API_URL=/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL
RUN npm run build

# Stage 2: prepare server image
FROM node:18-alpine
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install --production
COPY server/ ./server
COPY --from=client-build /app/client/build ./server/client/build

ENV NODE_ENV=production
ENV PORT=5000
WORKDIR /app/server
EXPOSE 5000
CMD ["node", "index.js"]

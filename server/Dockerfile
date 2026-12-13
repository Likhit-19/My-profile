FROM node:26-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY src ./src

USER node
EXPOSE 5000

CMD ["node", "src/index.js"]

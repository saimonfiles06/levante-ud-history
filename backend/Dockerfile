FROM node:22-slim
WORKDIR /app/backend
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
ENV DATA_FILE=/app/data/wikidata.json
EXPOSE 3000
CMD ["npm", "start"]
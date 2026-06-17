FROM node:18-alpine

# Set environment
ENV NODE_ENV=production

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY src/ ./src/

EXPOSE 5000

CMD ["node", "src/app.js"]

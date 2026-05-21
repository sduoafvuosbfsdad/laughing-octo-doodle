FROM oven/bun:1-alpine AS build
WORKDIR /app

COPY package.json bun.lock* ./

RUN bun install

COPY . .

EXPOSE 3000

CMD ["bun", "run", "dev", "--", "--host", "--port", "3000"]

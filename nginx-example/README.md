# Nginx + Express TypeScript Demo

Небольшой пример для лабораторной работы, который показывает работу Nginx как reverse proxy перед Express-сервером на TypeScript.

Главная идея: с компьютера открыт только порт Nginx `8080`, а Express-сервер `app:3000` доступен только внутри Docker Compose сети.

## Схема

```text
Browser / curl
      |
      | http://localhost:8080/api/hello
      v
Nginx container
      |
      | http://app:3000/hello
      v
Express TypeScript container
```

## Требования

- Node.js 20+
- npm
- Docker и Docker Compose

## Быстрый старт

Установите зависимости:

```bash
npm install
```

Проверьте TypeScript-сборку:

```bash
npm run build
```

Запустите Nginx и Express через Docker Compose:

```bash
docker compose up --build
```

Откройте в браузере:

```text
http://localhost:8080
```

Проверьте API через Nginx:

```bash
curl -i http://localhost:8080/api/hello
```

## Как понять, что запрос прошел через Nginx

1. В `docker-compose.yml` наружу опубликован только Nginx:

```yaml
ports:
  - "8080:80"
```

2. У Express-сервиса нет `ports`, есть только внутренний `expose`:

```yaml
expose:
  - "3000"
```

Это значит, что `app:3000` доступен другим контейнерам, но не опубликован напрямую на хост-машину.

3. Nginx добавляет заголовки перед проксированием запроса:

```nginx
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header X-Proxy-By nginx;
add_header X-Served-By nginx always;
```

4. Express возвращает эти данные в JSON-ответе:

```json
{
  "message": "Hello from Express TypeScript server",
  "nginxProof": {
    "proxyBy": "nginx",
    "servedThroughNginx": true,
    "forwardedFor": "172.18.0.1",
    "forwardedProto": "http",
    "host": "localhost"
  },
  "note": "Request came through Nginx reverse proxy."
}
```

5. В HTTP-ответе будет заголовок от Nginx:

```text
X-Served-By: nginx
```

## Полезные команды

Запустить контейнеры в фоне:

```bash
docker compose up --build -d
```

Посмотреть статус контейнеров:

```bash
docker compose ps
```

Посмотреть логи Nginx:

```bash
docker compose logs nginx
```

Посмотреть логи Express:

```bash
docker compose logs app
```

Остановить контейнеры:

```bash
docker compose down
```

## Скрипты

- `npm run dev` - запустить Express локально без Docker.
- `npm run build` - скомпилировать TypeScript в `dist`.
- `npm start` - запустить скомпилированный Express.
- `npm run docker:up` - запустить Docker Compose с пересборкой образа.
- `npm run docker:down` - остановить Docker Compose.
- `npm test` - проверить TypeScript-компиляцию.

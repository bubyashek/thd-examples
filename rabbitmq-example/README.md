# RabbitMQ TypeScript Demo

Небольшой демо-проект на TypeScript, который показывает базовый сценарий работы с RabbitMQ:

- RabbitMQ поднимается через Docker Compose.
- Producer публикует JSON-сообщение в очередь.
- Consumer читает сообщение, имитирует обработку и подтверждает его через `ack`.

## Требования

- Node.js 20+
- npm
- Docker и Docker Compose

## Быстрый старт

Установите зависимости:

```bash
npm install
```

Поднимите RabbitMQ:

```bash
npm run docker:up
```

Запустите consumer в первом терминале:

```bash
npm run consumer
```

Отправьте сообщение из второго терминала:

```bash
npm run producer
```

Можно передать свой текст сообщения:

```bash
npm run producer -- "Process payment #42"
```

## RabbitMQ Management UI

Веб-интерфейс доступен по адресу:

```text
http://localhost:15672
```

Логин и пароль для локального демо:

```text
guest / guest
```

Очередь по умолчанию: `demo.tasks`.

## Переменные окружения

Можно скопировать пример настроек:

```bash
cp .env.example .env
```

Доступные переменные:

```text
RABBITMQ_URL=amqp://guest:guest@localhost:5672
RABBITMQ_QUEUE=demo.tasks
PROCESSING_DELAY_MS=500
```

## Скрипты

- `npm run docker:up` - поднять RabbitMQ.
- `npm run docker:down` - остановить RabbitMQ и удалить compose-сеть.
- `npm run producer` - отправить одно сообщение.
- `npm run consumer` - слушать очередь и обрабатывать сообщения.
- `npm run build` - скомпилировать TypeScript в `dist`.
- `npm test` - проверить TypeScript-компиляцию.

## Что демонстрируется

- AMQP-подключение к RabbitMQ.
- Durable queue через `assertQueue(..., { durable: true })`.
- Persistent messages через `persistent: true`.
- Publisher confirms через confirm channel и `waitForConfirms()`.
- Fair dispatch через `prefetch(1)`.
- Manual acknowledgement через `ack`.

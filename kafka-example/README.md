# Kafka TypeScript Demo

Небольшой демо-проект на TypeScript для лабораторной работы, который показывает базовый сценарий работы с Apache Kafka:

- Kafka поднимается через Docker Compose.
- Producer публикует JSON-событие в topic.
- Consumer читает событие из topic и выводит его в консоль.
- Kafka UI позволяет посмотреть topic, partitions, сообщения и consumer group в браузере.

## Для чего нужна Kafka

Apache Kafka используется как брокер событий. Приложения не вызывают друг друга напрямую, а обмениваются сообщениями через Kafka.

Например:

```text
Producer -> Kafka topic -> Consumer
```

Producer отправляет событие, Kafka сохраняет его в topic, а consumer читает событие тогда, когда готов его обработать.

В отличие от обычной очереди, Kafka хранит сообщения некоторое время и позволяет нескольким consumer group независимо читать один и тот же поток событий.

## Основные понятия

- `Broker` - сервер Kafka, который хранит сообщения и обслуживает producer/consumer.
- `Topic` - логическая категория сообщений, например `demo.orders`.
- `Partition` - часть topic. Partition помогает масштабировать хранение и обработку сообщений.
- `Producer` - приложение, которое отправляет сообщения в Kafka.
- `Consumer` - приложение, которое читает сообщения из Kafka.
- `Consumer group` - группа consumers, которые совместно читают topic.

## Схема проекта

```text
npm run producer
      |
      | JSON event
      v
Kafka topic: demo.orders
      |
      | read event
      v
npm run consumer

Kafka UI -> http://localhost:8081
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

Поднимите Kafka и Kafka UI:

```bash
npm run docker:up
```

Откройте Kafka UI:

```text
http://localhost:8081
```

## Запуск consumer

В первом терминале запустите consumer:

```bash
npm run consumer
```

Consumer подпишется на topic `demo.orders` и будет ждать новые сообщения.

Пример вывода:

```text
Consumer is listening topic "demo.orders"
Consumer group: demo-orders-consumer
Press Ctrl+C to stop
```

## Отправка сообщения

Во втором терминале отправьте сообщение:

```bash
npm run producer
```

Можно передать свой текст:

```bash
npm run producer -- "Order #42 was created"
```

Пример вывода producer:

```text
Message sent to Kafka
Topic: demo.orders
Key: 8a98b7a4-3a1d-4e88-8d76-5e0dcbcf0102
Text: Order #42 was created
```

После этого consumer должен вывести полученное сообщение:

```text
Message received from Kafka
Topic: demo.orders
Partition: 0
Offset: 0
Key: 8a98b7a4-3a1d-4e88-8d76-5e0dcbcf0102
Value: {
  id: "8a98b7a4-3a1d-4e88-8d76-5e0dcbcf0102",
  type: "order.created",
  text: "Order #42 was created",
  createdAt: "2026-05-20T12:00:00.000Z",
  source: "kafka-example-producer"
}
```

## Проверка через Kafka UI

Откройте:

```text
http://localhost:8081
```

В Kafka UI можно посмотреть:

- cluster `local`;
- topic `demo.orders`;
- partitions topic;
- сообщения внутри topic;
- consumer group `demo-orders-consumer`.

Это удобно для лабораторной работы, потому что можно визуально показать, что topic был создан и сообщения действительно попали в Kafka.

## Переменные окружения

Можно скопировать пример настроек:

```bash
cp .env.example .env
```

Доступные переменные:

```text
KAFKA_BROKERS=localhost:29092
KAFKA_CLIENT_ID=kafka-example
KAFKA_TOPIC=demo.orders
KAFKA_GROUP_ID=demo-orders-consumer
CONSUMER_FROM_BEGINNING=true
```

## Скрипты

- `npm run docker:up` - поднять Kafka и Kafka UI.
- `npm run docker:down` - остановить Kafka, Kafka UI и удалить compose-сеть.
- `npm run producer` - отправить одно сообщение в Kafka.
- `npm run consumer` - слушать topic и выводить сообщения.
- `npm run build` - скомпилировать TypeScript в `dist`.
- `npm test` - проверить TypeScript-компиляцию.

## Что демонстрируется

- Подключение Node.js приложения к Kafka.
- Создание topic `demo.orders`.
- Отправка JSON-сообщения producer-ом.
- Чтение сообщения consumer-ом.
- Работа consumer group.
- Просмотр Kafka через Kafka UI.

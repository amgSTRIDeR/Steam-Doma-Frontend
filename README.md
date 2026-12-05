# Steam Дома — Frontend

Frontend-приложение для маркетплейса игр в стиле Steam, разрабатываемое в рамках учебного проекта.

## Описание

Steam Дома — это frontend-приложение интернет-магазина компьютерных игр в стиле Steam. Проект разработан в рамках учебного задания и направлен на создание современной интерфейсной части сервиса для просмотра каталога игр, фильтрации по жанрам и платформам, работы с корзиной и дальнейшего расширения функционала.

## Возможности

- каталог игр с серверным поиском, фильтрами, сортировкой и пагинацией
- добавление игр в корзину, удаление и пересчёт суммы заказа
- сохранение состава корзины в `localStorage` браузера; backend API пока не предоставляет серверную корзину
- адаптивный интерфейс для различных устройств
- поддержка темного и светлого оформления
- подготовка к интеграции с backend API

## Технологии

- React 19
- TypeScript
- Vite 8
- Apollo Client 4 + GraphQL
- Vitest + Testing Library
- ESLint + Prettier
- Docker / Dev Container

## Структура проекта

```text
/app
├── Dockerfile.dev
├── docker-compose.dev.yml
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
├── public/
├── src/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── test/
│       ├── App.test.tsx
│       └── setup.ts
└── coverage/
```

## Требования

- Node.js 22+ / npm
- Git
- Docker (если используете контейнерную среду)
- VS Code с расширением Dev Containers (опционально)

## Локальный запуск

Установите зависимости:

```bash
npm install
```

Если вы запускаете проект внутри Dev Container, используйте команду с привязкой к адресу контейнера:

```bash
npm run dev -- --host 0.0.0.0
```

Если запуск выполняется локально на хост-машине, достаточно:

```bash
npm run dev
```

После запуска приложение будет доступно по адресу:

```text
http://localhost:5173
```

Страница демонстрации UI-компонентов доступна по адресу `http://localhost:5173/components`
только в режиме разработки.

### Подключение к backend

GraphQL API задаётся переменной `VITE_GRAPHQL_URL`; удалённый endpoint указан в `.env.example`.

### Azure Static Web Apps

Конфигурация [staticwebapp.config.json](./public/staticwebapp.config.json) включает SPA fallback на `index.html`. Vite копирует файл в `dist`, откуда workflow загружает приложение в Azure Static Web Apps.

## Запуск через Docker

Для локальной разработки можно использовать контейнер:

```bash
docker compose -f docker-compose.dev.yml up -d --build
```

После этого проект доступен на стандартных портах Vite и локальной разработки (включая `5173`).

## Полезные команды

```bash
npm run dev         # запуск dev-сервера
npm run build       # сборка продакшн-версии
npm run preview     # локальный просмотр сборки
npm run test        # запуск тестов
npm run test:run    # прогон тестов один раз
npm run lint        # проверка ESLint
npm run format      # форматирование Prettier
```

## Тестирование

Проект использует Vitest и Testing Library для проверки базового рендера приложения.

```bash
npm run test:run
```

---

_Steam Дома — учебный проект, не связан с Valve Corporation и официальным сервисом Steam._

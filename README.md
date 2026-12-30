# Repeto

CRM для репетиторов. Репетитор ведет учеников, расписание, домашние задания, пакеты занятий и оплаты. У ученика свой кабинет, у репетитора публичная страница с онлайн-записью.

Рабочая версия https://repeto.ru

## Стек

- Сервер: NestJS, Prisma, PostgreSQL, Redis
- Интерфейс: Next.js, React, TypeScript, Gravity UI, Tailwind CSS
- Проверки: Playwright

## Как устроено

- `backend` содержит API. Каждый раздел лежит в своем модуле: ученики, занятия, оплаты, пакеты, файлы, уведомления, кабинет ученика, публичная запись.
- `backend/prisma` содержит схему базы и миграции.
- `frontend-gravity` содержит интерфейс репетитора, кабинет ученика и публичные страницы.
- `e2e` содержит браузерные сценарии.

Репетитор и ученик входят отдельно и видят только свои данные. Согласия хранятся вместе с версией документа, важные действия записываются в журнал. Есть связь с Google и Яндекс Календарем, Google Диском и Яндекс Диском.

## Запуск

Нужны Node.js 20 и Docker.

```bash
npm ci
cp backend/.env.example backend/.env
docker compose up -d postgres redis
npm run prisma:migrate
npm run prisma:seed
npm run dev:backend
npm run dev:frontend
```

Интерфейс откроется на http://localhost:3300, API на http://localhost:3200.

Интерфейс можно запустить и без сервера. Для этого в `frontend-gravity/.env.local` укажите `NEXT_PUBLIC_MOCK_MODE=true`.

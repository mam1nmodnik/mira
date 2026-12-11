# Правила работы агента

## Контекст проекта

- Стек: Next.js 16.5.0 App Router, React 19.3.1, TypeScript 7.0.2.
- Минимальная версия Node.js для Next.js 16 — 20.9.
- Next.js маршруты: `src/app/layout.tsx`, `src/app/page.tsx` и `src/app/api/**`; FSD-страница главного экрана: `src/_pages/home`; основной feature-слайс: `src/features/companion`.
- Глобальные стили: `src/app/globals.css`.
- Серверные endpoints: `src/app/api/status/route.ts`, `src/app/api/chat/route.ts` и `src/app/api/news/route.ts`.
- Проверки: `npm run build`, `npm run typecheck`; отдельного линтера и автоматизированных UI-тестов пока нет.

## Работа с проектом

- Перед изменениями изучай запрос, связанные файлы, действующие инструкции и существующие решения проекта.
- Сохраняй Next.js App Router. Не возвращай Vite и не мигрируй на другой стек без прямого требования.
- Соблюдай строгую типизацию и настройки `tsconfig.json`.
- Не добавляй зависимости, библиотеки, внешние API и поведение без необходимости и запроса. Для GigaChat сохраняй возможность работать без ключа.
- Учитывай границу Server/Client Components: браузерные API (`localStorage`, `window`, `DOMParser`) используй только в клиентских компонентах и после гидратации; API-ключи и внешние серверные запросы оставляй на сервере.
- Не смешивай факты о пользователе, устойчивые черты персонажа, текущее настроение, вымышленные истории и реальные новости.
- Не меняй функциональность, не связанную с задачей.
- Для Next API используй Route Handlers под `src/app/api/`; не возвращай отдельный `server.mjs` без отдельного требования.
- После изменений запускай подходящие проверки, проверяй итоговый diff и новые файлы. Не заявляй об успешных проверках, если они не запускались.

## Разделение интерфейса

- Следуй FSD-границам и правилам Next.js App Router из `docs/COMPONENTS.md`.
- `src/app/` используй как каталог маршрутов Next.js, не как FSD App layer. FSD-слои с конфликтующими именами размещай в `src/_app/` и `src/_pages/`.
- Направляй зависимости вниз по FSD-слоям; импорты между слайсами выполняй через публичный `index.ts`. Внутри слайса используй относительные импорты.
- Не создавай слои и слайсы заранее. В частности, `widgets`, `entities`, `shared` и FSD `_app` добавляй только при появлении соответствующей ответственности.
- Сохраняй строгую типизацию, иммутабельное обновление state, стабильные ключи, семантическую разметку и доступность.
- Не выполняй побочные эффекты во время рендера; синхронизацию с внешними системами делай через эффекты, а реакции на действия пользователя — через обработчики.

## Изучение, согласование и Git

- До реализации оцени масштаб задачи и объясни выбор. Для крупной задачи предложи отдельную ветку; для небольшой — текущую.
- Не начинай работу, создание/переключение ветки или коммит без требуемого пользователем подтверждения. Подтверждение плана, начало реализации и создание коммита — отдельные решения.
- Сейчас пользователь попросил временно не использовать Git. Не запускай Git-команды и не создавай репозиторий, ветку, коммит или push, пока пользователь отдельно не попросит вернуться к Git.
- Не используй разрушительные команды. Если Git будет снова включён, сначала проверь корень и состояние рабочей копии; не трогай и не включай посторонние изменения.
- Перед завершением перечисли изменения и проверки, а также оставшиеся ограничения. Для будущего коммита предложи сообщение, но дождись отдельного разрешения.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

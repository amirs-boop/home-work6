# UserHub

Приложение для просмотра пользователей и их постов через [JSONPlaceholder API](https://jsonplaceholder.typicode.com/).

## Стек

- React 19 + TypeScript + Vite (SWC)

## Запуск

```bash
npm install
npm run dev
```

## Структура проекта

```
src/
├── api/         # Функции для fetch-запросов
├── components/  # Декомпозированные компоненты
│   ├── UserCard   # Карточка одного пользователя
│   ├── UserList   # Список пользователей (сайдбар)
│   ├── PostItem   # Один пост
│   └── PostList   # Список постов
├── types/       # TypeScript интерфейсы (IUser, IPost)
├── App.tsx      # Корневой компонент, управление стейтом
└── main.tsx     # Точка входа
```

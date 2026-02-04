# 🚀 Быстрый старт

## Установка и запуск (3 команды)

```bash
npm install
npm start
```

Проект автоматически откроется в браузере на `http://localhost:3000`

## Что реализовано ✅

1. **Круговая навигация** - точки на окружности, анимированное вращение (GSAP)
2. **Анимация годов** - плавная смена чисел при переключении периодов
3. **Слайдер событий** - Swiper с навигацией и пагинацией
4. **TypeScript** - полная типизация всего кода
5. **SASS** - модульные стили с переменными и миксинами
6. **Webpack** - настроенная сборка с dev-сервером
7. **Адаптивность** - работает на desktop и mobile
8. **Независимость** - можно использовать несколько виджетов на странице

## Соответствие требованиям

✅ TypeScript  
✅ React.js  
✅ SASS  
✅ Webpack  
✅ Swiper для слайдеров  
✅ GSAP для анимаций  
❌ Без jQuery  
❌ Без Bootstrap/Tailwind  
❌ Без Material UI/Ant Design  

## Структура файлов

```
src/
├── components/
│   └── HistoricalDates.tsx    - главный компонент
├── data/
│   └── historicalData.ts      - данные (легко редактировать)
├── styles/
│   ├── HistoricalDates.scss   - стили виджета
│   └── App.scss               - глобальные стили
├── types/
│   └── index.ts               - TypeScript типы
└── App.tsx                    - точка входа
```

## Как добавить свои данные

Откройте `src/data/historicalData.ts` и измените массив `periods`:

```typescript
export const historicalData: HistoricalData = {
  periods: [
    {
      id: 1,
      startYear: 2015,
      endYear: 2022,
      category: 'Наука',
      events: [
        { year: 2015, description: 'Описание события...' },
        // добавьте свои события
      ]
    },
    // добавьте свои периоды (от 2 до 6)
  ]
};
```

## Возможные команды

```bash
npm start       # запуск dev-сервера
npm run dev     # то же самое
npm run build   # сборка для продакшена
```

## Технологии

- React 18.2.0
- TypeScript 5.3.3
- SASS 1.69.5
- Webpack 5.89.0
- Swiper 11.0.5
- GSAP 3.12.5

Готово к использованию! 🎉

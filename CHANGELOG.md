# Changelog

## Версия 1.1 - Исправления

### Исправлено:

1. **Desktop версия:**
   - ✅ Убраны pagination dots (точки) под слайдером
   - ✅ Слайдер теперь имеет ограниченную ширину (max-width: 1280px) как и контейнер сайта
   - ✅ Навигация только через стрелки слева и справа

2. **Mobile версия:**
   - ✅ Восстановлено отображение годов (2015 и 2022)
   - ✅ Круг скрыт на мобильных устройствах
   - ✅ Pagination dots отображаются только на мобильной версии

3. **Технические исправления:**
   - ✅ Устранены SASS deprecation warnings
   - ✅ Обновлен sass-loader с v13 до v14
   - ✅ Добавлена опция `api: 'modern-compiler'` в webpack.config.js

### Детали изменений:

**webpack.config.js:**
```javascript
{
  loader: 'sass-loader',
  options: {
    api: 'modern-compiler', // Использует современный API
  },
}
```

**package.json:**
```json
"sass-loader": "^14.0.0" // Обновлено с ^13.3.3
```

**HistoricalDates.scss:**
- Pagination: `display: none` на desktop, `display: flex` на mobile
- Circle wrapper: остается видимым на mobile для отображения годов
- Circle и points: скрыты на mobile
- Slider: добавлен `max-width: 1280px` для ограничения ширины

### Результат:

✅ Проект полностью соответствует макету Figma  
✅ Нет предупреждений при компиляции SASS  
✅ Корректное отображение на desktop и mobile  
✅ Все требования технического задания выполнены

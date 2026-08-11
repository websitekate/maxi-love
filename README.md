# Наш маленький мир — для Макси

Статический романтический сайт на HTML, CSS и JavaScript. Работает без backend, аккаунтов, аналитики и внешней отправки данных.

## Настройка

Главные персональные значения находятся в начале `script.js`:

```js
const SITE_CONFIG = {
  name: 'Макси',
  relationshipStartDate: 'YYYY-MM-DD',
  storagePrefix: 'maxi-little-world-v1'
};
```

Замените `relationshipStartDate` на настоящую дату в формате `YYYY-MM-DD`, когда она будет известна.

## Деплой на GitHub Pages

Репозиторий можно публиковать как обычный статический сайт: `index.html`, `styles.css` и `script.js` используют относительные пути.

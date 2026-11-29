# SEO-исправления для cinetsvet.com

Сайт собран на Astro (шаблон «Blog starter»). Ниже — что поменять в коде, по порядку важности. Все файлы из этого архива кладутся в проект по тем же путям.

## 1. Удалить демо-страницы шаблона (критично)

Сейчас Google видит в sitemap 7 мусорных страниц с «Lorem ipsum» и заголовком «Astro Blog». Это портит впечатление о сайте в поиске.

Удалить:
- `src/pages/about.astro`
- `src/pages/blog/` (всю папку)
- `src/content/blog/` (все посты: first-post, second-post, third-post, using-mdx, markdown-style-guide)
- `src/pages/rss.xml.js` (если есть) и ссылку на RSS в `BaseHead.astro`
- `src/content.config.ts` — убрать коллекцию `blog` (или весь файл, если больше ничего нет)

Затем добавить редиректы из `redirects-for-astro.config.mjs.txt` в `astro.config.mjs`, чтобы старые адреса вели на главную.

## 2. Title, description, H1 на главной

В `src/pages/index.astro` (или в `src/consts.ts`, если там `SITE_TITLE` / `SITE_DESCRIPTION`):

- **title** (58 символов):
  `Evgenii Tsvetkov — Director of Photography (DoP) in Berlin`
- **description** (137 символов, сейчас ~175 и обрезается):
  `Berlin-based Director of Photography for feature films, high-end series and shorts. 20+ years on set. Gold Diggers, My Mother's Penguins.`
- **H1**: сейчас только имя. Сделать:
  `<h1>Evgenii Tsvetkov <span>Director of Photography · Berlin</span></h1>`
  (подпись можно оформить мелким шрифтом — визуально почти ничего не меняется, а Google видит профессию и город).

## 3. Структурированные данные (JSON-LD)

Положить `src/components/PersonSchema.astro` и в `src/pages/index.astro` внутри `<head>`:

```astro
---
import PersonSchema from '../components/PersonSchema.astro';
---
<head>
  <BaseHead ... />
  <PersonSchema />
</head>
```

Проверка после деплоя: https://search.google.com/test/rich-results

## 4. robots.txt

Сейчас в robots.txt только комментарии и нет ссылки на sitemap. Положить `public/robots.txt` из архива.
Если домен за Cloudflare с включённым «Managed robots.txt», Cloudflare допишет свои строки сверху — это нормально.

## 5. Раздел «Selected work»

- «The Red Bracelets» — это H3, а под ним список других фильмов. Лучше отдельный H3 «Other credits» и под ним список.
- У каждой работы указать режиссёра, год, платформу/канал (у Alice Can't Wait и The Bug сейчас пусто). Это и для людей, и для поиска по названиям фильмов.
- Добавить кадры (стиллы) к работам с осмысленным `alt`, например `alt="Still from Gold Diggers, season 2 — night interior"`. Сейчас на странице одна картинка.

## 6. Не SEO, но обязательно в Германии

На сайте нет **Impressum** и **Datenschutzerklärung**. Для сайта самозанятого в Германии Impressum обязателен (§ 5 DDG), за его отсутствие бывают Abmahnungen.

Готовая страница: `src/pages/impressum.astro`. Перед публикацией:
1. Адрес (Quedlinburger Str. 77, 12627 Berlin) и USt-IdNr (DE361407532, Bescheid BZSt от 01.07.2023) уже вписаны. Осталось заменить `[+49 …]` на телефон.
2. Steuernummer на сайт не писать.
3. В `src/components/Footer.astro` добавить ссылку: `<a href="/impressum/">Impressum</a>`. Она должна быть видна на каждой странице.
4. Если `Header`/`Footer` в проекте называются иначе, поправить импорты вверху файла.

## 7. После деплоя

1. Google Search Console → добавить домен → отправить `https://cinetsvet.com/sitemap-index.xml`.
2. Там же — «Удаление URL» для `/blog/...` и `/about/`, чтобы быстрее исчезли из выдачи.
3. Профиль IMDb: вписать cinetsvet.com в поле «Personal website» — это сильная ссылка на сайт.

# Jerkgram · [jerkgram.app](https://jerkgram.app/)

**[English](https://jerkgram.app/) · [Русский](https://jerkgram.app/ru/)**

This repository serves the Jerkgram website via GitHub Pages. The iOS app and its source are in [Jerkgram-iOS](https://github.com/jerkgram/Jerkgram-iOS).

Главная страница и страница поддержки доступны на двух языках. Для просмотра этих страниц не нужен JavaScript. Исходники клиента и IPA публикуются в [репозитории iOS](https://github.com/jerkgram/Jerkgram-iOS/releases).

| Page | English | Русский |
|---|---|---|
| Jerkgram | [Download](https://jerkgram.app/#download) | [Скачать](https://jerkgram.app/ru/#download) |
| Project | [Support](https://jerkgram.app/support/) | [Поддержать](https://jerkgram.app/ru/support/) |

## Releases · Релизы

The [release pointer](latest.json), [mirror list](mirrors.json) and [shared source for AltStore Classic and SideStore](altstore-source.json) point to the same GitHub IPA. The first entry in the feed uses the app’s bundle version and build number. The Jerkgram version is in `marketingVersion`. The two localized pages link to the release on GitHub until the metadata matches.

Для нового релиза обновляйте обе страницы и три JSON-файла вместе. Версия Jerkgram указана в `marketingVersion`. Поля `version` и `buildVersion` соответствуют `Info.plist` в IPA. При расхождении данных остаётся ссылка на страницу релиза в GitHub.

The editable mark is [icon.svg](icon.svg). Regenerate `favicon.png` (32 px), `apple-touch-icon.png` (180 px) and `assets/icon-640.png` (640 px for the app feed) when changing it.

Чтобы заменить значок сайта, отредактируйте градиент `plum` и силуэт `plane` в [icon.svg](icon.svg). Обновите также три PNG для браузеров, домашнего экрана iOS и каталога приложений.

```sh
rsvg-convert -w 32 -h 32 icon.svg -o favicon.png
rsvg-convert -w 180 -h 180 icon.svg -o apple-touch-icon.png
rsvg-convert -w 640 -h 640 icon.svg -o assets/icon-640.png
```

## Telegram

[Project news · Новости](https://t.me/JerkgramApp) · [iOS](https://t.me/JerkgramiOS) · [Android](https://t.me/JerkgramAndroid) · [Community & beta · Сообщество и бета-тест](https://t.me/JerkgramCommunity)

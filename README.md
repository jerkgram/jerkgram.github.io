# Jerkgram · [jerkgram.app](https://jerkgram.app/)

**[English](https://jerkgram.app/) · [Русский](https://jerkgram.app/ru/)**

This repository serves the Jerkgram website via GitHub Pages. The site hosts the iOS installation guide and links to the official Android channel.

На сайте есть инструкция по установке клиента для iOS и ссылка на официальный канал Android. Главная страница и страница поддержки доступны на двух языках и работают без JavaScript.

| Page | English | Русский |
|---|---|---|
| Jerkgram | [Download](https://jerkgram.app/#download) | [Скачать](https://jerkgram.app/ru/#download) |
| Project | [Support](https://jerkgram.app/support/) | [Поддержать](https://jerkgram.app/ru/support/) |

## Releases · Релизы

- **[iOS](https://github.com/jerkgram/Jerkgram-iOS)** · [2.0.0 · Build 243](https://github.com/jerkgram/Jerkgram-iOS/releases/tag/v2.0.0) · [IPA](https://jerkgram.app/#download)
- **[Android](https://github.com/jerkgram/Jerkgram-Android)** · [1.1.0 · Build 4](https://github.com/jerkgram/Jerkgram-Android/blob/main/CHANGELOG.md) (source · исходники) · [APK](https://t.me/JerkgramAndroid)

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

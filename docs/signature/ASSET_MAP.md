# Карта ресурсов

Инвентаризация локальных файлов на 15 декабря 2026. `public/media` содержит 264 файла и занимает около 54 MB. Папка `Рендеры мебели` — около 429 MB и 173 файла, `video` — 143 MB и 31 файл. Эти папки не следует переносить в веб-сборку целиком. Некоторые имена файлов описывают сцены, но не подтверждают модель, подлинность, права или связь с текущими вариантами тканей.

## Проверенные визуально

- `public/media/renders/cloud/01.jpg` — интерьер Cloud, 1440 × 803, около 110 KB. Используется в утверждённом hero и галерее. Внешний вид рассмотрен в браузере на широком и мобильном экранах.
- `public/media/renders/siena/01.jpg` — интерьер Siena, первый кадр галереи и категория кроватей. Рассмотрен на desktop и мобильном. Подходит для крупного первого кадра без сильной обрезки изголовья.
- `public/media/renders/prado/01.jpg` — изображение категории диванов, видно в главной. Проверить полное соответствие модели перед использованием в карточке.
- `public/media/renders/luna/02.jpg` — текущее изображение для ткани букле. Фрагмент рендера товара, не подтверждённый каталоговый образец ткани.

Для остальных моделей ниже перечислен первый доступный кадр и каталог. Это проверка существования файлов, не рейтинг качества. До передачи фотографу и ретушёру просмотреть каждый вариант и подтвердить, что мебель совпадает с конкретной моделью. Полный визуальный отбор всех файлов в этом проходе не выполнен.

## Все каталоги моделей

| Модель | Файлов изображений | Первый файл для просмотра | Все ракурсы |
|---|---:|---|---|
| aero | 5 | `public/media/renders/aero/01.jpg` | `public/media/renders/aero/` |
| alba | 7 | `public/media/renders/alba/01.jpg` | `public/media/renders/alba/` |
| cloud | 6 | `public/media/renders/cloud/01.jpg` | `public/media/renders/cloud/` |
| como | 5 | `public/media/renders/como/01.jpg` | `public/media/renders/como/` |
| cruz | 6 | `public/media/renders/cruz/01.jpg` | `public/media/renders/cruz/` |
| cube | 5 | `public/media/renders/cube/01.jpg` | `public/media/renders/cube/` |
| domino | 6 | `public/media/renders/domino/01.jpg` | `public/media/renders/domino/` |
| giga | 6 | `public/media/renders/giga/01.jpg` | `public/media/renders/giga/` |
| klick | 5 | `public/media/renders/klick/01.jpg` | `public/media/renders/klick/` |
| ligna | 6 | `public/media/renders/ligna/01.jpg` | `public/media/renders/ligna/` |
| linea | 5 | `public/media/renders/linea/01.jpg` | `public/media/renders/linea/` |
| lineo | 6 | `public/media/renders/lineo/01.jpg` | `public/media/renders/lineo/` |
| loft | 5 | `public/media/renders/loft/01.jpg` | `public/media/renders/loft/` |
| luna | 5 | `public/media/renders/luna/01.jpg` | `public/media/renders/luna/` |
| mars | 5 | `public/media/renders/mars/01.jpg` | `public/media/renders/mars/` |
| moderna | 5 | `public/media/renders/moderna/01.jpg` | `public/media/renders/moderna/` |
| monza | 6 | `public/media/renders/monza/01.jpg` | `public/media/renders/monza/` |
| neo | 5 | `public/media/renders/neo/01.jpg` | `public/media/renders/neo/` |
| nova | 5 | `public/media/renders/nova/01.jpg` | `public/media/renders/nova/` |
| orion | 5 | `public/media/renders/orion/01.jpg` | `public/media/renders/orion/` |
| plana | 7 | `public/media/renders/plana/01.jpg` | `public/media/renders/plana/` |
| polo | 5 | `public/media/renders/polo/01.jpg` | `public/media/renders/polo/` |
| prado | 5 | `public/media/renders/prado/01.jpg` | `public/media/renders/prado/` |
| riva | 7 | `public/media/renders/riva/01.jpg` | `public/media/renders/riva/` |
| scandi | 6 | `public/media/renders/scandi/01.jpg` | `public/media/renders/scandi/` |
| siena | 7 | `public/media/renders/siena/01.jpg` | `public/media/renders/siena/` |
| trio | 5 | `public/media/renders/trio/01.jpg` | `public/media/renders/trio/` |
| urban | 6 | `public/media/renders/urban/01.jpg` | `public/media/renders/urban/` |
| verona | 5 | `public/media/renders/verona/01.jpg` | `public/media/renders/verona/` |
| vertex | 5 | `public/media/renders/vertex/01.jpg` | `public/media/renders/vertex/` |
| vesta | 5 | `public/media/renders/vesta/01.jpg` | `public/media/renders/vesta/` |

## Материалы и детали

Текущий `src/data/fabrics.ts` ссылается на `orion/02.jpg` для велюра, `luna/02.jpg` для букле, `scandi/02.jpg` для рогожки, `vesta/04.jpg` для Waterproof. Это рендеры мебели, а не подтверждённые макроснимки всех цветов. Значения Martindale и цена из данных требуют паспорта поставщика. Для полноценной библиотеки собрать фотографии образцов с линейкой и серой картой, названиями коллекций, кодами оттенков, датой и разрешением на публикацию. Предусмотреть состояние «фото уточняется».

`src/data/technologies.ts` использует `riva/04.jpg`, `alba/04.jpg`, `vesta/04.jpg`, `siena/01.jpg` и `trio/01.jpg` для технологических тем. Перед публикацией конструктивной схемы проверить, что кадр показывает именно описанный механизм и модель. Имена файлов `Рендеры мебели/Gas-lift_bed_revealing_storage_c…_e89b8a45_2K.jpg` и `Рендеры мебели/Sofa_leg_on_wooden_floor_ab599e8e_2K.jpg` указывают на потенциальные детали, но их содержимое и связь с товарами не установлены. Это кандидаты на ручной просмотр, не готовые доказательства конструкции.

## Отзывы, видео и производство

- `public/media/reviews/<slug>/` — 21 папка. Сопоставить каждый файл с записью в `src/data/reviews.ts`, авторством, разрешением и реальной моделью. Использовать только после проверки.
- `public/media/avatars/client-1.jpg` … `client-8.jpg` — текущие аватары. Проверить происхождение и согласие.
- `public/media/map/moldova-chisinau-map.png` — существующая основа карты отзывов. На странице доставки карта не должна заменять доступную таблицу тарифов.
- `public/media/clips/tech-architecture-poster.jpg` и `tech-architecture.mp4` — кандидат для обсуждения визуального языка технологий. Проверить сюжет до использования.
- `kitten-anticlaw-poster.jpg` и `kitten-anticlaw.mp4` — текущая иллюстрация раздела ткани. Нельзя считать ролик испытанием конкретного материала без подтверждения.
- `dad-son-lego-poster.jpg`, `mom-reading-poster.jpg`, `couple-chess-poster.jpg` и соседние MP4 — lifestyle-кадры. Не подписывать их как фотографии производства или реальных покупателей без доказательств.
- `public/media/hero/hero-siena.mp4`, `hero-moderna.mp4` — сохранённые ролики, по 2,2 MB на диске. Не добавлять в первый экран без проверки скорости и сохранения утверждённой композиции.

## Привязка к будущим секциям

Главная использует Cloud 01 как утверждённый hero, Prado 01 и Siena 01 как отправные изображения категорий, Luna 02 как временный иллюстративный кадр ткани. Каталог берёт первые согласованные ракурсы из таблицы, товар — соответствующую папку модели, отзывы — привязанные клиентские изображения, технологии — проверенные фото каркаса и механизма, доставка — текущую карту с текстовой таблицей, контакты — только подтверждённую фотографию местоположения. Для производства настоящий архив цеха пока не подтверждён, требуется съёмка или проверка происхождения.

Сравнить размеры и ракурсы на 390 и 1440, сохранить важные части изделия, записать источник, автора, права, дату съёмки, модель и вариант ткани. После отбора создать адаптивные производные файлы и проверить визуально, исходники сохранить.

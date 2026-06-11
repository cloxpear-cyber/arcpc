# Папка для фото пионеров

## Как это работает по умолчанию

Эта папка изначально **пустая**. Это нормально и сделано специально:

- При открытии раздела «Пионеры» проект пытается загрузить файлы вида `images/pioneers/babbage.jpg`, `images/pioneers/turing.jpg` и так далее.
- Если файла нет — автоматически срабатывает встроенный fallback и рисуется **красивый SVG-портрет** с инициалами и стилизацией под эпоху (сепия для XIX века, фиолетовый для середины XX, техно-синий для современников).
- В таком виде раздел уже полностью пригоден для предзащиты и работает офлайн.

## Если вы хотите реальные фотопортреты

Положите в эту папку JPG-файлы со следующими именами. Они автоматически заменят SVG-заглушки.

| Файл | Кто | Прямая ссылка для скачивания |
|---|---|---|
| `babbage.jpg` | Чарльз Бэббидж | https://upload.wikimedia.org/wikipedia/commons/6/6b/Charles_Babbage_-_1860.jpg |
| `lovelace.jpg` | Ада Лавлейс | https://upload.wikimedia.org/wikipedia/commons/0/0c/Carpenter_portrait_of_Ada_Lovelace_-_detail.png |
| `turing.jpg` | Алан Тьюринг | https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg |
| `neumann.jpg` | Джон фон Нейман | https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.jpg |
| `zuse.jpg` | Конрад Цузе | https://upload.wikimedia.org/wikipedia/commons/0/04/ETH-BIB-Zuse%2C_Konrad_%281910-1995%29-Portr_17287.tif_%28cropped%29.jpg |
| `eckert-mauchly.jpg` | Эккерт и Мокли (фото ENIAC) | https://upload.wikimedia.org/wikipedia/commons/4/4e/Two_women_operating_ENIAC_%28full_resolution%29.jpg |
| `shockley.jpg` | Уильям Шокли | https://upload.wikimedia.org/wikipedia/commons/5/53/William_Shockley_at_the_blackboard.jpeg |
| `kilby-noyce.jpg` | Джек Килби | https://upload.wikimedia.org/wikipedia/commons/d/d1/Jack_Kilby.jpg |
| `hoff.jpg` | Тед Хофф (чип Intel 4004) | https://upload.wikimedia.org/wikipedia/commons/c/c5/Intel_C4004.jpg |
| `wozniak-jobs.jpg` | Стив Джобс | https://upload.wikimedia.org/wikipedia/commons/d/da/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg |
| `torvalds.jpg` | Линус Торвальдс | https://upload.wikimedia.org/wikipedia/commons/0/02/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg |
| `moore.jpg` | Гордон Мур | https://upload.wikimedia.org/wikipedia/commons/0/0d/Gordon_Moore_with_brain_2004.jpg |

### Самый быстрый способ скачать всё разом (Linux/macOS)

```bash
cd images/pioneers
curl -L -o babbage.jpg        "https://upload.wikimedia.org/wikipedia/commons/6/6b/Charles_Babbage_-_1860.jpg"
curl -L -o lovelace.jpg       "https://upload.wikimedia.org/wikipedia/commons/0/0c/Carpenter_portrait_of_Ada_Lovelace_-_detail.png"
curl -L -o turing.jpg         "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg"
curl -L -o neumann.jpg        "https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.jpg"
curl -L -o zuse.jpg           "https://upload.wikimedia.org/wikipedia/commons/0/04/ETH-BIB-Zuse%2C_Konrad_%281910-1995%29-Portr_17287.tif_%28cropped%29.jpg"
curl -L -o eckert-mauchly.jpg "https://upload.wikimedia.org/wikipedia/commons/4/4e/Two_women_operating_ENIAC_%28full_resolution%29.jpg"
curl -L -o shockley.jpg       "https://upload.wikimedia.org/wikipedia/commons/5/53/William_Shockley_at_the_blackboard.jpeg"
curl -L -o kilby-noyce.jpg    "https://upload.wikimedia.org/wikipedia/commons/d/d1/Jack_Kilby.jpg"
curl -L -o hoff.jpg           "https://upload.wikimedia.org/wikipedia/commons/c/c5/Intel_C4004.jpg"
curl -L -o wozniak-jobs.jpg   "https://upload.wikimedia.org/wikipedia/commons/d/da/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg"
curl -L -o torvalds.jpg       "https://upload.wikimedia.org/wikipedia/commons/0/02/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg"
curl -L -o moore.jpg          "https://upload.wikimedia.org/wikipedia/commons/0/0d/Gordon_Moore_with_brain_2004.jpg"
```

### Для Windows PowerShell

```powershell
cd images\pioneers
$urls = @{
    "babbage.jpg"        = "https://upload.wikimedia.org/wikipedia/commons/6/6b/Charles_Babbage_-_1860.jpg"
    "lovelace.jpg"       = "https://upload.wikimedia.org/wikipedia/commons/0/0c/Carpenter_portrait_of_Ada_Lovelace_-_detail.png"
    "turing.jpg"         = "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg"
    "neumann.jpg"        = "https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.jpg"
    "zuse.jpg"           = "https://upload.wikimedia.org/wikipedia/commons/0/04/ETH-BIB-Zuse%2C_Konrad_%281910-1995%29-Portr_17287.tif_%28cropped%29.jpg"
    "eckert-mauchly.jpg" = "https://upload.wikimedia.org/wikipedia/commons/4/4e/Two_women_operating_ENIAC_%28full_resolution%29.jpg"
    "shockley.jpg"       = "https://upload.wikimedia.org/wikipedia/commons/5/53/William_Shockley_at_the_blackboard.jpeg"
    "kilby-noyce.jpg"    = "https://upload.wikimedia.org/wikipedia/commons/d/d1/Jack_Kilby.jpg"
    "hoff.jpg"           = "https://upload.wikimedia.org/wikipedia/commons/c/c5/Intel_C4004.jpg"
    "wozniak-jobs.jpg"   = "https://upload.wikimedia.org/wikipedia/commons/d/da/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg"
    "torvalds.jpg"       = "https://upload.wikimedia.org/wikipedia/commons/0/02/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg"
    "moore.jpg"          = "https://upload.wikimedia.org/wikipedia/commons/0/0d/Gordon_Moore_with_brain_2004.jpg"
}
$urls.GetEnumerator() | ForEach-Object { Invoke-WebRequest $_.Value -OutFile $_.Key }
```

## Лицензия фотографий

Все фотографии взяты с **Wikimedia Commons** и находятся либо в общественном достоянии (Public Domain — старые портреты вроде Бэббиджа и Лавлейс), либо распространяются по лицензиям CC BY-SA 3.0 / CC BY 2.0 / CC BY 3.0 (современные деятели). Подробности — на странице каждого файла на Wikipedia. Для дипломной работы и образовательных целей использование разрешено; при публичном использовании рекомендуется указать авторство.

## Размер и формат

- Рекомендуемый размер: **600×420 px** или больше (карточка обрезает по `object-fit: cover`).
- Соотношение сторон: близко к 3:2 — портретные фото будут смотреться лучше всего.
- Формат: JPG. Если хотите PNG — переименуйте в `.jpg` или поменяйте расширение в `assets/data.js`.

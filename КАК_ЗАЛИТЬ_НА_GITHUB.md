# 🚀 Как залить проект на GitHub

Все уже готово! Остался последний шаг - создать репозиторий на GitHub и запушить код.

---

## ✅ Что уже сделано:

- ✅ Git инициализирован
- ✅ Первый коммит создан (17 файлов)
- ✅ Privacy Policy страница создана (`privacy.html`)
- ✅ README для GitHub создан (`README_GITHUB.md`)
- ✅ .gitignore настроен (защищает .env файл)

---

## 📝 Пошаговая инструкция:

### Шаг 1: Создайте репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Заполните:
   - **Repository name:** `amazon-ads-api-tester` (или любое другое имя)
   - **Description:** `🚀 Amazon Ads API testing tool with automatic authorization`
   - **Public** или **Private** - на ваш выбор
   - ❌ **НЕ СТАВЬТЕ** галочки на:
     - Initialize with README
     - Add .gitignore
     - Add license

   (У нас уже всё есть локально!)

3. Нажмите **"Create repository"**

### Шаг 2: Свяжите локальный репозиторий с GitHub

После создания репозитория GitHub покажет инструкции. Используйте команды для **existing repository**:

Скопируйте URL вашего репозитория (будет выглядеть как `https://github.com/Juli374/amazon-ads-api-tester.git`)

Затем выполните в терминале:

```bash
# Добавьте remote
git remote add origin https://github.com/Juli374/НАЗВАНИЕ_РЕПОЗИТОРИЯ.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Запушьте код
git push -u origin main
```

**Замените `НАЗВАНИЕ_РЕПОЗИТОРИЯ` на имя вашего репозитория!**

### Шаг 3: Настройте GitHub Pages для Privacy Policy

1. Перейдите в настройки репозитория:
   ```
   https://github.com/Juli374/НАЗВАНИЕ_РЕПОЗИТОРИЯ/settings/pages
   ```

2. В разделе **"Source"**:
   - Выберите **"Deploy from a branch"**
   - Branch: **main**
   - Folder: **/ (root)**

3. Нажмите **"Save"**

4. Подождите 1-2 минуты

5. Ваша Privacy Policy будет доступна по адресу:
   ```
   https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/privacy.html
   ```

### Шаг 4: Используйте URL в Login with Amazon

Теперь у вас есть публичный URL для Privacy Policy!

Используйте его в Login with Amazon Security Profile:

```
https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/privacy.html
```

Или основной README:
```
https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/README_GITHUB.html
```

---

## 🎯 Быстрая команда (всё в одном):

Замените `НАЗВАНИЕ_РЕПОЗИТОРИЯ` на ваше имя репозитория:

```bash
# 1. Создайте репозиторий на GitHub (через веб-интерфейс)

# 2. Выполните эти команды:
git remote add origin https://github.com/Juli374/НАЗВАНИЕ_РЕПОЗИТОРИЯ.git
git branch -M main
git push -u origin main

# 3. Включите GitHub Pages в настройках репозитория

# 4. Используйте URL:
# https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/privacy.html
```

---

## 📋 Рекомендуемое название репозитория:

- `amazon-ads-api-tester` ⭐ (рекомендую)
- `amazon-ads-tester`
- `ads-api-testing-tool`
- `amazon-advertising-api`

---

## 🔒 Public vs Private репозиторий:

### Public (рекомендую):
- ✅ GitHub Pages работает бесплатно
- ✅ Privacy Policy будет доступна публично
- ✅ Можно поделиться с другими
- ⚠️ .env файл защищен .gitignore (не попадет в репозиторий)

### Private:
- ✅ Код приватный
- ⚠️ GitHub Pages требует платный план
- Альтернатива: используйте другой URL для Privacy Policy

---

## 📁 Что будет в репозитории:

```
amazon-ads-api-tester/
├── 📄 README_GITHUB.md          ⭐ Главный README
├── 📄 privacy.html              ⭐ Privacy Policy для LwA
├── 📄 server.js                 Основной сервер
├── 📄 amazonAds.js              API модуль
├── 📄 envManager.js             Авто-сохранение .env
├── 📄 package.json
├── 📄 .gitignore                Защищает .env
├── 📄 .env.example              Пример конфига
└── 📁 Документация/
    ├── НАЧАТЬ_ЗДЕСЬ.txt
    ├── АВТОМАТИЧЕСКАЯ_АВТОРИЗАЦИЯ.md
    ├── ИНСТРУКЦИЯ.md
    └── ЧТО_НОВОГО.md
```

**⚠️ Важно:** `.env` файл с вашими credentials **НЕ ПОПАДЕТ** в репозиторий! Он защищен `.gitignore`.

---

## ✅ После успешного push:

1. Репозиторий будет доступен:
   ```
   https://github.com/Juli374/НАЗВАНИЕ_РЕПОЗИТОРИЯ
   ```

2. Privacy Policy будет доступна (после включения GitHub Pages):
   ```
   https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/privacy.html
   ```

3. Используйте этот URL в Login with Amazon Security Profile

---

## 🎨 Бонус: Красивый README на GitHub

После push GitHub автоматически отобразит `README_GITHUB.md` на главной странице репозитория.

Если хотите, можете переименовать:

```bash
# Переименовать README_GITHUB.md в README.md
mv README_GITHUB.md README_temp.md
mv README.md README_RU.md
mv README_temp.md README.md

# Закоммитить изменения
git add .
git commit -m "Rename README for GitHub display"
git push
```

---

## 🆘 Если что-то пошло не так:

### Ошибка: "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/Juli374/НАЗВАНИЕ_РЕПОЗИТОРИЯ.git
```

### Ошибка аутентификации

GitHub может попросить войти. Используйте:
- Personal Access Token (рекомендуется)
- Или GitHub Desktop
- Или SSH ключи

Создать токен: https://github.com/settings/tokens

### Проблемы с GitHub Pages

- Подождите 2-3 минуты после включения
- Проверьте что выбрана ветка **main**
- Убедитесь что репозиторий **Public**

---

## 🚀 Готово!

После выполнения этих шагов:

1. ✅ Код на GitHub
2. ✅ Privacy Policy доступна публично
3. ✅ Можно использовать URL в Login with Amazon
4. ✅ Можно делиться репозиторием
5. ✅ Credentials защищены (.env не в репозитории)

---

**Следующий шаг:** Используйте URL Privacy Policy при создании Security Profile:

```
https://juli374.github.io/НАЗВАНИЕ_РЕПОЗИТОРИЯ/privacy.html
```

Затем следуйте инструкциям в `НАЧАТЬ_ЗДЕСЬ.txt` для запуска приложения!

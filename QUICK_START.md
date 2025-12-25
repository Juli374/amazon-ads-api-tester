# Быстрый старт

## Шаг 1: Установка

```bash
cd /Users/yuliiparfonov/api_click
npm install
```

## Шаг 2: Настройка credentials

1. Скопируйте `.env.example` в `.env`:
```bash
cp .env.example .env
```

2. Получите Client ID и Client Secret:
   - Перейдите на https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html
   - Создайте Security Profile
   - Скопируйте Client ID и Client Secret

3. Настройте Redirect URI в Security Profile:
   - Добавьте: `http://localhost:3004/callback`

4. Заполните `.env`:
```env
CLIENT_ID=amzn1.application-oa2-client.ВАШ_CLIENT_ID
CLIENT_SECRET=ВАШ_CLIENT_SECRET
REDIRECT_URI=http://localhost:3004/callback
REGION=NA
PORT=3004
```

## Шаг 3: Запуск сервера

```bash
npm start
```

Сервер запустится на http://localhost:3004

## Шаг 4: Авторизация

### 4.1. Получите URL для авторизации

```bash
curl http://localhost:3004/auth/start
```

### 4.2. Откройте URL в браузере

Скопируйте URL из ответа и откройте в браузере. Авторизуйтесь через Amazon.

### 4.3. Получите authorization code

После авторизации вас перенаправит на `/callback?code=...`
Скопируйте **code** и добавьте в `.env`:

```env
AUTHORIZATION_CODE=ваш_код
```

### 4.4. Обменяйте код на токены

```bash
curl -X POST http://localhost:3004/auth/exchange
```

Скопируйте токены из ответа и добавьте в `.env`:

```env
ACCESS_TOKEN=ваш_access_token
REFRESH_TOKEN=ваш_refresh_token
```

## Шаг 5: Получите Profile ID

```bash
curl http://localhost:3004/profiles
```

Скопируйте `profileId` и добавьте в `.env`:

```env
PROFILE_ID=ваш_profile_id
```

## Шаг 6: Тестируйте API!

```bash
# Получить кампании
curl http://localhost:3004/campaigns

# Получить ad groups
curl http://localhost:3004/adgroups

# Получить keywords
curl http://localhost:3004/keywords

# Получить product ads
curl http://localhost:3004/productads

# Получить portfolios
curl http://localhost:3004/portfolios

# Проверить статус
curl http://localhost:3004/status
```

## Обновление токена

Access token истекает через 1 час. Обновите его:

```bash
curl -X POST http://localhost:3004/auth/refresh
```

Обновите `ACCESS_TOKEN` в `.env`.

---

**Готово!** Теперь вы можете тестировать Amazon Ads API.

Для подробной информации смотрите [README.md](./README.md)

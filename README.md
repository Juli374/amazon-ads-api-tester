# Amazon Ads API Tester

Тестовое приложение для работы с Amazon Ads Management API. Позволяет безопасно протестировать все API endpoints перед интеграцией в основное приложение.

## Возможности

- OAuth 2.0 авторизация через Login with Amazon
- Управление токенами доступа
- Получение профилей рекламодателя
- Работа с кампаниями, ad groups, keywords, product ads
- Работа с портфолио
- Генерация и скачивание отчетов
- Простой REST API для тестирования через curl/Postman

## Установка

### 1. Установите зависимости

```bash
cd /Users/yuliiparfonov/api_click
npm install
```

### 2. Настройте окружение

Скопируйте `.env.example` в `.env`:

```bash
cp .env.example .env
```

## Получение Credentials

### Шаг 1: Регистрация для доступа к API

1. Перейдите на https://advertising.amazon.com/API
2. Нажмите "Request Access" и заполните форму
3. Дождитесь одобрения (обычно несколько дней)
4. После одобрения вы получите email с инструкциями

### Шаг 2: Создание Login with Amazon Security Profile

1. Перейдите на https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html
2. Создайте новый Security Profile:
   - **Security Profile Name**: "My Ads API Tester" (или любое другое имя)
   - **Security Profile Description**: "Testing Amazon Ads API"
   - **Consent Privacy Notice URL**: можно указать любой URL (например, https://example.com)
3. После создания, нажмите "Show Client ID and Client Secret"
4. Скопируйте **Client ID** и **Client Secret** в `.env` файл

### Шаг 3: Настройка Redirect URI

1. В том же Security Profile, перейдите в раздел "Web Settings"
2. Нажмите "Edit"
3. Добавьте **Allowed Return URLs**:
   ```
   http://localhost:3004/callback
   ```
4. Сохраните изменения

### Шаг 4: Заполните .env файл

Откройте `.env` и добавьте полученные данные:

```env
CLIENT_ID=amzn1.application-oa2-client.ваш_client_id
CLIENT_SECRET=ваш_client_secret
REDIRECT_URI=http://localhost:3004/callback
REGION=NA
PORT=3004
```

**Регионы:**
- `NA` - North America (США, Канада, Мексика)
- `EU` - Europe (Великобритания, Германия, Франция и т.д.)
- `FE` - Far East (Япония, Австралия, Индия и т.д.)

## Запуск приложения

```bash
npm start
```

Или для разработки с автоперезагрузкой:

```bash
npm run dev
```

Сервер запустится на http://localhost:3004

## Пошаговая инструкция по использованию

### Этап 1: Авторизация

#### 1.1. Получите URL для авторизации

```bash
curl http://localhost:3004/auth/start
```

Скопируйте URL из ответа и откройте его в браузере.

#### 1.2. Авторизуйтесь

1. Войдите в Amazon аккаунт, связанный с Amazon Ads
2. Разрешите доступ приложению
3. Вас перенаправит на `http://localhost:3004/callback?code=...`
4. Скопируйте **code** из URL или из ответа JSON

#### 1.3. Добавьте authorization code в .env

```env
AUTHORIZATION_CODE=ваш_authorization_code
```

#### 1.4. Обменяйте код на токены

```bash
curl -X POST http://localhost:3004/auth/exchange
```

Скопируйте `access_token` и `refresh_token` из ответа и добавьте в `.env`:

```env
ACCESS_TOKEN=ваш_access_token
REFRESH_TOKEN=ваш_refresh_token
```

### Этап 2: Получение профиля

#### 2.1. Получите список профилей

```bash
curl http://localhost:3004/profiles
```

Вы получите список всех профилей, доступных вашему аккаунту. Пример:

```json
[
  {
    "profileId": 1234567890,
    "countryCode": "US",
    "currencyCode": "USD",
    "dailyBudget": 100.00,
    "timezone": "America/Los_Angeles",
    "accountInfo": {
      "marketplaceStringId": "ATVPDKIKX0DER",
      "name": "My Store Name",
      "type": "seller"
    }
  }
]
```

#### 2.2. Добавьте Profile ID в .env

Скопируйте `profileId` нужного профиля:

```env
PROFILE_ID=1234567890
```

### Этап 3: Тестирование API

Теперь можно тестировать все endpoints:

#### Получить кампании

```bash
curl http://localhost:3004/campaigns
```

#### Получить ad groups

```bash
curl http://localhost:3004/adgroups
```

#### Получить keywords

```bash
curl http://localhost:3004/keywords
```

#### Получить product ads

```bash
curl http://localhost:3004/productads
```

#### Получить portfolios

```bash
curl http://localhost:3004/portfolios
```

#### Получить конкретный профиль

```bash
curl http://localhost:3004/profile/1234567890
```

### Обновление токена

Access token истекает через 1 час. Используйте refresh token для получения нового:

```bash
curl -X POST http://localhost:3004/auth/refresh
```

Обновите `ACCESS_TOKEN` в `.env` файле.

## Проверка статуса

Проверьте, все ли credentials настроены правильно:

```bash
curl http://localhost:3004/status
```

Ответ покажет, какие переменные настроены:

```json
{
  "status": "running",
  "port": 3004,
  "hasClientId": true,
  "hasClientSecret": true,
  "hasAccessToken": true,
  "hasRefreshToken": true,
  "hasProfileId": true,
  "region": "NA"
}
```

## Доступные Endpoints

### Авторизация

- `GET /auth/start` - Получить URL для авторизации
- `GET /callback` - Callback для authorization code (используется браузером)
- `POST /auth/exchange` - Обменять authorization code на токены
- `POST /auth/refresh` - Обновить access token

### API запросы

- `GET /profiles` - Получить все профили
- `GET /profile/:profileId` - Получить конкретный профиль
- `GET /campaigns` - Получить все кампании
- `GET /adgroups` - Получить все ad groups
- `GET /keywords` - Получить все keywords
- `GET /productads` - Получить все product ads
- `GET /portfolios` - Получить все portfolios

### Служебные

- `GET /` - Главная страница с инструкциями
- `GET /status` - Проверить статус приложения

## Примеры использования с curl

### Полный цикл авторизации

```bash
# 1. Получить URL для авторизации
curl http://localhost:3004/auth/start

# 2. Откройте URL в браузере и авторизуйтесь

# 3. Добавьте code в .env как AUTHORIZATION_CODE

# 4. Обменяйте код на токены
curl -X POST http://localhost:3004/auth/exchange

# 5. Добавьте токены в .env

# 6. Получите профили
curl http://localhost:3004/profiles

# 7. Добавьте PROFILE_ID в .env

# 8. Тестируйте API
curl http://localhost:3004/campaigns
```

## Troubleshooting

### Ошибка "invalid_client"

- Проверьте, что CLIENT_ID и CLIENT_SECRET правильно скопированы из LwA Security Profile
- Убедитесь, что нет лишних пробелов

### Ошибка "invalid_grant"

- AUTHORIZATION_CODE можно использовать только один раз
- Получите новый код через `/auth/start`
- Код истекает через 5 минут

### Ошибка "Unauthorized" при API запросах

- Проверьте, что ACCESS_TOKEN актуален (истекает через 1 час)
- Обновите токен через `/auth/refresh`
- Убедитесь, что PROFILE_ID правильный

### Ошибка "Profile not found"

- Убедитесь, что используете правильный регион (NA/EU/FE)
- Проверьте, что профиль существует через `/profiles`

## Расширение функционала

Вы можете добавить новые endpoints в `amazonAds.js` и `server.js`:

### Пример: создание новой кампании

```javascript
// В amazonAds.js уже есть метод createCampaign

// Добавьте endpoint в server.js:
app.post('/campaigns', async (req, res) => {
  try {
    const result = await amazonAds.createCampaign(req.body);
    res.json({ message: 'Кампания создана', data: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

Использование:

```bash
curl -X POST http://localhost:3004/campaigns \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Campaign",
    "campaignType": "sponsoredProducts",
    "targetingType": "manual",
    "state": "enabled",
    "dailyBudget": 10.00,
    "startDate": "20250101"
  }'
```

## Документация Amazon Ads API

- [Официальная документация](https://advertising.amazon.com/API/docs/en-us)
- [Авторизация](https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/overview)
- [Getting Started](https://advertising.amazon.com/API/docs/en-us/guides/get-started/overview)

## Безопасность

- **НИКОГДА** не коммитьте `.env` файл в git
- `.env` уже добавлен в `.gitignore`
- Храните credentials в безопасности
- Используйте это приложение только для тестирования в изолированной среде

## Лицензия

ISC

---

**Готово к использованию!** Следуйте пошаговой инструкции выше для настройки и тестирования Amazon Ads API.

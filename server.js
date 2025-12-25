require('dotenv').config();
const express = require('express');
const amazonAds = require('./amazonAds');
const envManager = require('./envManager');

const app = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

// ============================================
// МАРШРУТЫ ДЛЯ OAUTH АВТОРИЗАЦИИ
// ============================================

// Шаг 1: Получение authorization URL (с автоматическим редиректом)
app.get('/auth/start', (req, res) => {
  const authUrl = amazonAds.getAuthorizationUrl();

  // Если запрос через браузер - показываем HTML страницу с авто-редиректом
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Amazon Ads API - Авторизация</title>
        <meta http-equiv="refresh" content="3;url=${authUrl}">
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
            text-align: center;
          }
          .auth-box {
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }
          h1 { color: #ff9900; margin-bottom: 20px; }
          .spinner {
            border: 4px solid #f3f3f3;
            border-top: 4px solid #ff9900;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            animation: spin 1s linear infinite;
            margin: 30px auto;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .manual-link {
            margin-top: 30px;
            padding: 15px;
            background: #fff3cd;
            border-radius: 8px;
          }
          .manual-link a {
            color: #856404;
            text-decoration: none;
            font-weight: bold;
          }
          .manual-link a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="auth-box">
          <h1>🔐 Amazon Ads API Авторизация</h1>
          <p>Перенаправление на страницу авторизации Amazon...</p>
          <div class="spinner"></div>
          <p style="color: #666; font-size: 14px;">
            Автоматический редирект через 3 секунды
          </p>
          <div class="manual-link">
            <p>Если не произошел автоматический редирект:</p>
            <a href="${authUrl}" target="_blank">Нажмите здесь для авторизации</a>
          </div>
          <div style="margin-top: 30px; padding: 20px; background: #e7f3ff; border-radius: 8px; text-align: left;">
            <h3 style="margin-top: 0;">📋 Что произойдет:</h3>
            <ol style="line-height: 1.8;">
              <li>Вы будете перенаправлены на Amazon</li>
              <li>Войдите в аккаунт Amazon Ads</li>
              <li>Разрешите доступ приложению</li>
              <li>Все credentials сохранятся <strong>автоматически</strong> в .env</li>
              <li>API будет готов к использованию</li>
            </ol>
          </div>
        </div>
      </body>
      </html>
    `);
  }

  // Если запрос через curl/API - возвращаем JSON
  res.json({
    message: 'Откройте эту ссылку в браузере для авторизации',
    url: authUrl,
    hint: 'Или откройте http://localhost:' + PORT + '/auth/start в браузере',
    instructions: [
      '1. Откройте URL в браузере',
      '2. Войдите в Amazon Ads аккаунт',
      '3. Разрешите доступ',
      '4. Все данные сохранятся автоматически в .env',
      '5. Готово к использованию!'
    ]
  });
});

// Шаг 2: Callback endpoint для получения authorization code (АВТОМАТИЧЕСКИЙ)
app.get('/callback', async (req, res) => {
  const { code, error } = req.query;

  if (error) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Ошибка авторизации</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
          .error { background: #fee; border: 2px solid #c33; padding: 20px; border-radius: 8px; }
          h1 { color: #c33; }
        </style>
      </head>
      <body>
        <div class="error">
          <h1>❌ Ошибка авторизации</h1>
          <p><strong>Детали:</strong> ${error}</p>
        </div>
      </body>
      </html>
    `);
  }

  if (!code) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Ошибка</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
          .error { background: #fee; border: 2px solid #c33; padding: 20px; border-radius: 8px; }
          h1 { color: #c33; }
        </style>
      </head>
      <body>
        <div class="error">
          <h1>❌ Ошибка</h1>
          <p>Authorization code не получен</p>
        </div>
      </body>
      </html>
    `);
  }

  // АВТОМАТИЧЕСКИ сохраняем authorization code
  console.log('📥 Authorization code получен, сохраняю в .env...');
  envManager.updateEnvVariable('AUTHORIZATION_CODE', code);

  // АВТОМАТИЧЕСКИ обмениваем код на токены
  console.log('🔄 Обмениваю код на токены...');

  try {
    const tokens = await amazonAds.exchangeAuthorizationCode();

    // АВТОМАТИЧЕСКИ сохраняем токены
    console.log('💾 Сохраняю токены в .env...');
    envManager.updateEnvVariable('ACCESS_TOKEN', tokens.access_token);
    envManager.updateEnvVariable('REFRESH_TOKEN', tokens.refresh_token);

    // АВТОМАТИЧЕСКИ получаем профили
    console.log('📋 Получаю профили...');
    const profiles = await amazonAds.getProfiles();

    let profileSection = '';
    if (profiles && profiles.length > 0) {
      // АВТОМАТИЧЕСКИ сохраняем первый профиль
      const firstProfile = profiles[0];
      console.log('💾 Сохраняю первый профиль в .env...');
      envManager.updateEnvVariable('PROFILE_ID', firstProfile.profileId.toString());

      profileSection = `
        <div class="success-box">
          <h2>✅ Профиль автоматически сохранен</h2>
          <p><strong>Profile ID:</strong> ${firstProfile.profileId}</p>
          <p><strong>Country:</strong> ${firstProfile.countryCode || 'N/A'}</p>
          <p><strong>Currency:</strong> ${firstProfile.currencyCode || 'N/A'}</p>
          <p><strong>Account:</strong> ${firstProfile.accountInfo?.name || 'N/A'}</p>
          ${profiles.length > 1 ? `<p><em>Найдено еще ${profiles.length - 1} профилей. Используйте GET /profiles чтобы увидеть все.</em></p>` : ''}
        </div>
      `;
    }

    // Показываем красивую страницу успеха
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Авторизация успешна!</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 900px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
          }
          .success {
            background: #d4edda;
            border: 2px solid #28a745;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }
          .success-box {
            background: white;
            padding: 20px;
            margin: 20px 0;
            border-radius: 8px;
            border-left: 4px solid #28a745;
          }
          h1 { color: #28a745; margin-top: 0; }
          h2 { color: #333; margin-top: 0; }
          .next-steps {
            background: #fff3cd;
            border: 2px solid #ffc107;
            padding: 20px;
            border-radius: 8px;
            margin-top: 20px;
          }
          .next-steps h2 { color: #856404; }
          code {
            background: #f4f4f4;
            padding: 3px 8px;
            border-radius: 4px;
            font-family: monospace;
            display: inline-block;
            margin: 5px 0;
          }
          .code-block {
            background: #2d2d2d;
            color: #f8f8f2;
            padding: 15px;
            border-radius: 6px;
            margin: 10px 0;
            overflow-x: auto;
          }
          .endpoint {
            margin: 10px 0;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 4px;
          }
          .status { color: #28a745; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="success">
          <h1>🎉 Авторизация успешно завершена!</h1>
          <p class="status">Все данные автоматически сохранены в .env файл</p>

          <div class="success-box">
            <h2>✅ Authorization Code</h2>
            <p>Сохранен автоматически</p>
          </div>

          <div class="success-box">
            <h2>✅ Access Token</h2>
            <p>Получен и сохранен автоматически</p>
            <p><small>Истекает через 1 час</small></p>
          </div>

          <div class="success-box">
            <h2>✅ Refresh Token</h2>
            <p>Получен и сохранен автоматически</p>
            <p><small>Используется для обновления access token</small></p>
          </div>

          ${profileSection}

          <div class="next-steps">
            <h2>🚀 Готово к использованию!</h2>
            <p>Теперь вы можете тестировать Amazon Ads API:</p>

            <div class="endpoint">
              <strong>Получить кампании:</strong>
              <div class="code-block">curl http://localhost:${PORT}/campaigns</div>
            </div>

            <div class="endpoint">
              <strong>Получить ad groups:</strong>
              <div class="code-block">curl http://localhost:${PORT}/adgroups</div>
            </div>

            <div class="endpoint">
              <strong>Получить keywords:</strong>
              <div class="code-block">curl http://localhost:${PORT}/keywords</div>
            </div>

            <div class="endpoint">
              <strong>Получить все профили:</strong>
              <div class="code-block">curl http://localhost:${PORT}/profiles</div>
            </div>

            <div class="endpoint">
              <strong>Проверить статус:</strong>
              <div class="code-block">curl http://localhost:${PORT}/status</div>
            </div>
          </div>

          <p style="margin-top: 30px; text-align: center; color: #666;">
            Можете закрыть это окно и начать работу с API
          </p>
        </div>
      </body>
      </html>
    `);

  } catch (error) {
    console.error('❌ Ошибка при обмене кода на токены:', error.message);

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Ошибка обмена токенов</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
          .error { background: #fee; border: 2px solid #c33; padding: 20px; border-radius: 8px; }
          h1 { color: #c33; }
          .code { background: #f4f4f4; padding: 10px; border-radius: 4px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <div class="error">
          <h1>❌ Ошибка при обмене кода на токены</h1>
          <p><strong>Authorization code сохранен в .env</strong>, но не удалось обменять его на токены.</p>
          <div class="code">${error.message}</div>
          <p>Попробуйте выполнить обмен вручную:</p>
          <pre>curl -X POST http://localhost:${PORT}/auth/exchange</pre>
        </div>
      </body>
      </html>
    `);
  }
});

// Шаг 3: Обмен authorization code на access и refresh tokens
app.post('/auth/exchange', async (req, res) => {
  try {
    const tokens = await amazonAds.exchangeAuthorizationCode();
    res.json({
      message: 'Токены успешно получены!',
      tokens: tokens,
      nextSteps: [
        '1. Скопируйте access_token и refresh_token',
        '2. Добавьте их в .env файл',
        '3. Теперь можно использовать API endpoints'
      ]
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to exchange authorization code',
      details: error.message
    });
  }
});

// Обновление access token используя refresh token (АВТОМАТИЧЕСКОЕ СОХРАНЕНИЕ)
app.post('/auth/refresh', async (req, res) => {
  try {
    const tokens = await amazonAds.refreshAccessToken();

    // АВТОМАТИЧЕСКИ сохраняем новый access token
    console.log('💾 Сохраняю обновленный access token в .env...');
    envManager.updateEnvVariable('ACCESS_TOKEN', tokens.access_token);

    res.json({
      message: 'Access token обновлен и автоматически сохранен в .env!',
      tokens: tokens,
      saved: true
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to refresh access token',
      details: error.message
    });
  }
});

// ============================================
// ТЕСТОВЫЕ API ENDPOINTS
// ============================================

// Получить список профилей
app.get('/profiles', async (req, res) => {
  try {
    const profiles = await amazonAds.getProfiles();
    res.json({
      message: 'Профили получены успешно',
      data: profiles,
      note: 'Скопируйте profileId нужного профиля в .env как PROFILE_ID'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get profiles',
      details: error.message
    });
  }
});

// Получить информацию о конкретном профиле
app.get('/profile/:profileId', async (req, res) => {
  try {
    const profile = await amazonAds.getProfile(req.params.profileId);
    res.json({
      message: 'Профиль получен успешно',
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get profile',
      details: error.message
    });
  }
});

// Получить кампании
app.get('/campaigns', async (req, res) => {
  try {
    const campaigns = await amazonAds.getCampaigns();
    res.json({
      message: 'Кампании получены успешно',
      count: campaigns.length,
      data: campaigns
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get campaigns',
      details: error.message
    });
  }
});

// Получить ad groups
app.get('/adgroups', async (req, res) => {
  try {
    const adGroups = await amazonAds.getAdGroups();
    res.json({
      message: 'Ad Groups получены успешно',
      count: adGroups.length,
      data: adGroups
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get ad groups',
      details: error.message
    });
  }
});

// Получить keywords
app.get('/keywords', async (req, res) => {
  try {
    const keywords = await amazonAds.getKeywords();
    res.json({
      message: 'Keywords получены успешно',
      count: keywords.length,
      data: keywords
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get keywords',
      details: error.message
    });
  }
});

// Получить product ads
app.get('/productads', async (req, res) => {
  try {
    const productAds = await amazonAds.getProductAds();
    res.json({
      message: 'Product Ads получены успешно',
      count: productAds.length,
      data: productAds
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get product ads',
      details: error.message
    });
  }
});

// Получить portfolios
app.get('/portfolios', async (req, res) => {
  try {
    const portfolios = await amazonAds.getPortfolios();
    res.json({
      message: 'Portfolios получены успешно',
      count: portfolios.length,
      data: portfolios
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get portfolios',
      details: error.message
    });
  }
});

// ============================================
// СЛУЖЕБНЫЕ ENDPOINTS
// ============================================

// Проверка статуса приложения
app.get('/status', (req, res) => {
  res.json({
    status: 'running',
    port: PORT,
    hasClientId: !!process.env.CLIENT_ID,
    hasClientSecret: !!process.env.CLIENT_SECRET,
    hasAccessToken: !!process.env.ACCESS_TOKEN,
    hasRefreshToken: !!process.env.REFRESH_TOKEN,
    hasProfileId: !!process.env.PROFILE_ID,
    region: process.env.REGION || 'NA'
  });
});

// Главная страница с инструкциями
app.get('/', (req, res) => {
  res.json({
    message: 'Amazon Ads API Tester',
    version: '1.0.0',
    endpoints: {
      auth: {
        'GET /auth/start': 'Получить URL для авторизации',
        'GET /callback': 'Callback для authorization code',
        'POST /auth/exchange': 'Обменять authorization code на токены',
        'POST /auth/refresh': 'Обновить access token'
      },
      api: {
        'GET /profiles': 'Получить все профили',
        'GET /profile/:profileId': 'Получить конкретный профиль',
        'GET /campaigns': 'Получить все кампании',
        'GET /adgroups': 'Получить все ad groups',
        'GET /keywords': 'Получить все keywords',
        'GET /productads': 'Получить все product ads',
        'GET /portfolios': 'Получить все portfolios'
      },
      util: {
        'GET /status': 'Проверить статус приложения',
        'GET /': 'Показать это сообщение'
      }
    },
    quickStart: [
      '1. Настройте .env файл с CLIENT_ID и CLIENT_SECRET',
      '2. GET /auth/start - получите URL для авторизации',
      '3. Откройте URL в браузере и авторизуйтесь',
      '4. POST /auth/exchange - обменяйте code на токены',
      '5. Добавьте токены в .env',
      '6. GET /profiles - получите список профилей',
      '7. Добавьте PROFILE_ID в .env',
      '8. Используйте остальные endpoints для тестирования'
    ]
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Amazon Ads API Tester запущен на http://localhost:${PORT}`);
  console.log(`📖 Откройте http://localhost:${PORT} для инструкций`);
  console.log(`🔧 Проверьте статус: http://localhost:${PORT}/status`);
});

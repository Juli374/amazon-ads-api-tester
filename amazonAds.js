const axios = require('axios');
const qs = require('qs');

// API endpoints по регионам
const API_ENDPOINTS = {
  NA: 'https://advertising-api.amazon.com',
  EU: 'https://advertising-api-eu.amazon.com',
  FE: 'https://advertising-api-fe.amazon.com'
};

// OAuth endpoints
const OAUTH_ENDPOINTS = {
  NA: 'https://www.amazon.com/ap/oa',
  EU: 'https://eu.account.amazon.com/ap/oa',
  FE: 'https://apac.account.amazon.com/ap/oa'
};

const TOKEN_URL = 'https://api.amazon.com/auth/o2/token';

// Получить API endpoint для текущего региона
function getApiEndpoint() {
  const region = process.env.REGION || 'NA';
  return API_ENDPOINTS[region];
}

// Получить OAuth endpoint для текущего региона
function getOAuthEndpoint() {
  const region = process.env.REGION || 'NA';
  return OAUTH_ENDPOINTS[region];
}

// Генерация URL для авторизации
function getAuthorizationUrl() {
  const params = {
    client_id: process.env.CLIENT_ID,
    scope: 'advertising::campaign_management',
    response_type: 'code',
    redirect_uri: process.env.REDIRECT_URI
  };

  const queryString = qs.stringify(params);
  return `${getOAuthEndpoint()}?${queryString}`;
}

// Обмен authorization code на access и refresh tokens
async function exchangeAuthorizationCode() {
  const authCode = process.env.AUTHORIZATION_CODE;

  if (!authCode) {
    throw new Error('AUTHORIZATION_CODE не найден в .env файле');
  }

  const data = {
    grant_type: 'authorization_code',
    code: authCode,
    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET,
    redirect_uri: process.env.REDIRECT_URI
  };

  try {
    const response = await axios.post(TOKEN_URL, qs.stringify(data), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    console.log('✅ Токены получены успешно');
    console.log('💾 Добавьте эти значения в .env файл:');
    console.log(`ACCESS_TOKEN=${response.data.access_token}`);
    console.log(`REFRESH_TOKEN=${response.data.refresh_token}`);

    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при обмене authorization code:', error.response?.data || error.message);
    throw error;
  }
}

// Обновление access token используя refresh token
async function refreshAccessToken() {
  const refreshToken = process.env.REFRESH_TOKEN;

  if (!refreshToken) {
    throw new Error('REFRESH_TOKEN не найден в .env файле');
  }

  const data = {
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET
  };

  try {
    const response = await axios.post(TOKEN_URL, qs.stringify(data), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    console.log('✅ Access token обновлен');
    console.log('💾 Обновите в .env файле:');
    console.log(`ACCESS_TOKEN=${response.data.access_token}`);

    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при обновлении токена:', error.response?.data || error.message);
    throw error;
  }
}

// Создание axios instance с нужными headers
function createApiClient(profileId = null) {
  const headers = {
    'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`,
    'Amazon-Advertising-API-ClientId': process.env.CLIENT_ID,
    'Content-Type': 'application/json'
  };

  // Добавляем profile ID если передан или есть в env
  const profile = profileId || process.env.PROFILE_ID;
  if (profile) {
    headers['Amazon-Advertising-API-Scope'] = profile;
  }

  return axios.create({
    baseURL: getApiEndpoint(),
    headers: headers
  });
}

// ============================================
// API МЕТОДЫ
// ============================================

// Получить все профили
async function getProfiles() {
  try {
    const client = createApiClient();
    const response = await client.get('/v2/profiles');

    console.log(`✅ Получено ${response.data.length} профилей`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении профилей:', error.response?.data || error.message);
    throw error;
  }
}

// Получить конкретный профиль
async function getProfile(profileId) {
  try {
    const client = createApiClient();
    const response = await client.get(`/v2/profiles/${profileId}`);

    console.log(`✅ Профиль ${profileId} получен`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении профиля:', error.response?.data || error.message);
    throw error;
  }
}

// Получить кампании
async function getCampaigns(profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get('/v2/sp/campaigns');

    console.log(`✅ Получено ${response.data.length} кампаний`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении кампаний:', error.response?.data || error.message);
    throw error;
  }
}

// Получить ad groups
async function getAdGroups(profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get('/v2/sp/adGroups');

    console.log(`✅ Получено ${response.data.length} ad groups`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении ad groups:', error.response?.data || error.message);
    throw error;
  }
}

// Получить keywords
async function getKeywords(profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get('/v2/sp/keywords');

    console.log(`✅ Получено ${response.data.length} keywords`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении keywords:', error.response?.data || error.message);
    throw error;
  }
}

// Получить product ads
async function getProductAds(profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get('/v2/sp/productAds');

    console.log(`✅ Получено ${response.data.length} product ads`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении product ads:', error.response?.data || error.message);
    throw error;
  }
}

// Получить portfolios
async function getPortfolios(profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get('/v2/portfolios');

    console.log(`✅ Получено ${response.data.length} portfolios`);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении portfolios:', error.response?.data || error.message);
    throw error;
  }
}

// Создать кампанию (пример создания ресурса)
async function createCampaign(campaignData, profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.post('/v2/sp/campaigns', [campaignData]);

    console.log('✅ Кампания создана');
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при создании кампании:', error.response?.data || error.message);
    throw error;
  }
}

// Обновить кампанию
async function updateCampaign(campaignData, profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.put('/v2/sp/campaigns', [campaignData]);

    console.log('✅ Кампания обновлена');
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при обновлении кампании:', error.response?.data || error.message);
    throw error;
  }
}

// Получить отчет по кампаниям
async function getCampaignsReport(reportData, profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.post('/v2/sp/campaigns/report', reportData);

    console.log('✅ Отчет запрошен, reportId:', response.data.reportId);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при запросе отчета:', error.response?.data || error.message);
    throw error;
  }
}

// Проверить статус отчета
async function getReportStatus(reportId, profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get(`/v2/reports/${reportId}`);

    console.log('✅ Статус отчета получен:', response.data.status);
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при получении статуса отчета:', error.response?.data || error.message);
    throw error;
  }
}

// Скачать отчет
async function downloadReport(reportId, profileId = null) {
  try {
    const client = createApiClient(profileId);
    const response = await client.get(`/v2/reports/${reportId}/download`);

    console.log('✅ Отчет скачан');
    return response.data;
  } catch (error) {
    console.error('❌ Ошибка при скачивании отчета:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = {
  getAuthorizationUrl,
  exchangeAuthorizationCode,
  refreshAccessToken,
  getProfiles,
  getProfile,
  getCampaigns,
  getAdGroups,
  getKeywords,
  getProductAds,
  getPortfolios,
  createCampaign,
  updateCampaign,
  getCampaignsReport,
  getReportStatus,
  downloadReport
};

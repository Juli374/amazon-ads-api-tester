#!/bin/bash

# Amazon Ads API Test Commands
# Используйте эти команды для быстрого тестирования API

echo "🔧 Amazon Ads API Test Commands"
echo "================================"
echo ""

BASE_URL="http://localhost:3004"

# Проверка статуса
echo "📊 Проверка статуса приложения:"
echo "curl $BASE_URL/status"
echo ""

# Авторизация
echo "🔐 АВТОМАТИЧЕСКАЯ АВТОРИЗАЦИЯ:"
echo "================================"
echo "Просто откройте в браузере:"
echo "open $BASE_URL/auth/start"
echo ""
echo "Или получите URL через curl:"
echo "curl $BASE_URL/auth/start"
echo ""
echo "⚡ Всё остальное происходит АВТОМАТИЧЕСКИ:"
echo "   ✅ Authorization code сохраняется"
echo "   ✅ Токены получаются и сохраняются"
echo "   ✅ Profile ID получается и сохраняется"
echo ""

echo "🔐 Обновить access token (когда истечет через 1 час):"
echo "curl -X POST $BASE_URL/auth/refresh"
echo ""

# API запросы
echo "📋 Получить все профили:"
echo "curl $BASE_URL/profiles"
echo ""

echo "📋 Получить конкретный профиль (замените PROFILE_ID):"
echo "curl $BASE_URL/profile/PROFILE_ID"
echo ""

echo "📊 Получить кампании:"
echo "curl $BASE_URL/campaigns"
echo ""

echo "📊 Получить ad groups:"
echo "curl $BASE_URL/adgroups"
echo ""

echo "📊 Получить keywords:"
echo "curl $BASE_URL/keywords"
echo ""

echo "📊 Получить product ads:"
echo "curl $BASE_URL/productads"
echo ""

echo "📊 Получить portfolios:"
echo "curl $BASE_URL/portfolios"
echo ""

echo "================================"
echo "💡 Скопируйте нужную команду и выполните в терминале"

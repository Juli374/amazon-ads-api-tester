# Amazon Ads API Tester

🚀 Local testing application for Amazon Ads Management API with **automatic authorization**.

## Features

- ✅ **Fully Automated OAuth 2.0** - No manual token copying!
- ✅ **Auto-saves credentials** to .env file
- ✅ **Beautiful web interface** for authorization flow
- ✅ **Complete API testing suite** - campaigns, keywords, ad groups, etc.
- ✅ **Simple REST endpoints** - test with curl or Postman
- ✅ **Automatic token refresh** - tokens saved automatically

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Amazon Credentials

1. Go to [Login with Amazon Console](https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html)
2. Create a Security Profile
3. Add Allowed Return URL: `http://localhost:3004/callback`
4. Copy Client ID and Client Secret

### 3. Configure .env

Add only TWO values to `.env`:

```env
CLIENT_ID=amzn1.application-oa2-client.YOUR_CLIENT_ID
CLIENT_SECRET=YOUR_CLIENT_SECRET
```

Everything else will be filled **automatically**!

### 4. Start Server

```bash
npm start
```

### 5. Authorize (Just 2 clicks!)

Open in browser:
```
http://localhost:3004/auth/start
```

Click "Allow" on Amazon → **Done!** 🎉

All credentials saved automatically:
- ✅ Authorization Code
- ✅ Access Token
- ✅ Refresh Token
- ✅ Profile ID

### 6. Test API

```bash
curl http://localhost:3004/campaigns
curl http://localhost:3004/keywords
curl http://localhost:3004/adgroups
```

## Documentation

- [🇷🇺 НАЧАТЬ_ЗДЕСЬ.txt](./НАЧАТЬ_ЗДЕСЬ.txt) - Quick start (Russian)
- [🇷🇺 АВТОМАТИЧЕСКАЯ_АВТОРИЗАЦИЯ.md](./АВТОМАТИЧЕСКАЯ_АВТОРИЗАЦИЯ.md) - Automatic auth guide (Russian)
- [🇷🇺 ИНСТРУКЦИЯ.md](./ИНСТРУКЦИЯ.md) - Full instructions (Russian)
- [🇬🇧 README.md](./README.md) - Full documentation (English)

## Architecture

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │ 1. Open /auth/start
       ↓
┌─────────────┐
│   Server    │ 2. Redirect to Amazon
│  (port 3004)│
└──────┬──────┘
       │ 3. OAuth callback
       ↓
┌─────────────┐
│ envManager  │ 4. Auto-save to .env
└─────────────┘
       │
       ↓
┌─────────────┐
│    .env     │ ✅ All credentials saved!
└─────────────┘
```

## Endpoints

### Authorization
- `GET /auth/start` - Start OAuth flow (auto-redirect)
- `GET /callback` - OAuth callback (auto-saves everything)
- `POST /auth/refresh` - Refresh access token (auto-saves)

### API Testing
- `GET /profiles` - Get all profiles
- `GET /campaigns` - Get all campaigns
- `GET /adgroups` - Get all ad groups
- `GET /keywords` - Get all keywords
- `GET /productads` - Get all product ads
- `GET /portfolios` - Get all portfolios

### Utilities
- `GET /status` - Check app status
- `GET /` - Show all endpoints

## Before vs After

### ❌ Before (12 steps, 30+ minutes)
1. Get authorization URL
2. Open in browser
3. Copy authorization code
4. Manually add to .env
5. Exchange code for tokens
6. Copy access token
7. Manually add to .env
8. Copy refresh token
9. Manually add to .env
10. Get profiles
11. Copy profile ID
12. Manually add to .env

### ✅ After (3 steps, 1 minute)
1. Open `http://localhost:3004/auth/start`
2. Click "Allow" on Amazon
3. Done! Everything saved automatically 🎉

## Environment Variables

```env
# You fill manually:
CLIENT_ID=...
CLIENT_SECRET=...

# Filled automatically after auth:
AUTHORIZATION_CODE=...  ✅
ACCESS_TOKEN=...        ✅
REFRESH_TOKEN=...       ✅
PROFILE_ID=...          ✅

# Default values:
REDIRECT_URI=http://localhost:3004/callback
REGION=NA
PORT=3004
```

## Tech Stack

- **Express.js** - Web server
- **Axios** - HTTP client
- **dotenv** - Environment variables
- **envManager** - Auto .env updates (custom)

## Security

- ✅ No external data collection
- ✅ All data stored locally
- ✅ .env protected by .gitignore
- ✅ OAuth 2.0 standard
- ✅ Runs on localhost only

## Privacy Policy

[View Privacy Policy](./privacy.html)

This application:
- Does NOT collect any data
- Does NOT store data externally
- Does NOT share information
- Runs entirely on your local machine

## License

ISC

## Requirements

- Node.js 14+
- npm
- Amazon Ads API access
- Login with Amazon credentials

## Support

For issues or questions, please open a GitHub issue.

---

**Made with ❤️ for testing Amazon Ads API**

**⚡ Automatic authorization • 🚀 Fast testing • 💾 Auto-save everything**

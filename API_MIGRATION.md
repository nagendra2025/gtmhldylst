# Backend to Next.js API Routes Migration

## ✅ Migration Complete

The Spring Boot backend has been successfully converted to Next.js API routes. All functionality is now in TypeScript and ready for Vercel deployment.

## 📁 File Structure

### API Routes (Next.js App Router)
- `src/app/api/hldys/route.ts` - Holiday list endpoint
- `src/app/api/tdy/route.ts` - Today's holidays endpoint
- `src/app/api/countries/route.ts` - Supported countries endpoint

### Services & Utilities
- `src/lib/services/calendarific-client.ts` - Calendarific API client (server-side only)
- `src/lib/types/calendarific.ts` - TypeScript type definitions
- `src/lib/utils/validation.ts` - Request validation logic
- `src/lib/utils/html-utils.ts` - HTML table generation utilities

### Updated Files
- `src/app/lib/api.ts` - Updated to call `/api/hldys` (removed `/api-backend` proxy)
- `next.config.mjs` - Removed proxy configuration

## 🔑 Environment Variables Required

Create `.env.local` in the root directory with:

```env
# Calendarific API Key (REQUIRED)
CALENDARIFIC_API_KEY=your_calendarific_api_key

# Supabase (optional - for future features)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Get Calendarific API Key:** https://calendarific.com/api-documentation

## 🚀 Next Steps

### 1. Set Up Environment Variables
```bash
# Create .env.local in the root directory
# Add your CALENDARIFIC_API_KEY
```

### 2. Test Locally
```bash
npm run dev
```

Test endpoints:
- http://localhost:3000/api/hldys?cntry=CA&yyyy=2024
- http://localhost:3000/api/tdy?cntrys=ca,in,us
- http://localhost:3000/api/countries

### 3. Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `CALENDARIFIC_API_KEY` (required)
   - `NEXT_PUBLIC_SUPABASE_URL` (if using Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (if using Supabase)
4. Deploy!

## 📝 API Endpoints

All endpoints match the original Spring Boot API:

### GET `/api/hldys`
Query params:
- `cntry` (required) - 2-letter ISO country code
- `yyyy` (optional) - Year (defaults to current year)
- `mm` (optional) - Month (1-12)
- `dd` (optional) - Day (1-31)
- `typ` (optional) - Holiday type filter

### GET `/api/tdy`
Query params:
- `cntrys` (required) - Comma-separated country codes
- `typ` (optional) - Holiday type filter

### GET `/api/countries`
Returns HTML table of all supported countries.

## 🔒 Security

- ✅ Calendarific API key is server-side only (never exposed to browser)
- ✅ All API routes run on server
- ✅ Environment variables are secure

## 📦 What Was Ported

- ✅ Input validation (country codes, dates, year ranges)
- ✅ Calendarific API integration
- ✅ Data transformation and deduplication
- ✅ HTML table generation
- ✅ Error handling
- ✅ All three endpoints with same functionality

## 🗑️ Backend Folder

The `backend/` folder is no longer needed for Vercel deployment. You can:
- Keep it for reference
- Delete it if you're fully committed to Next.js API routes
- Use it for local development/testing if needed


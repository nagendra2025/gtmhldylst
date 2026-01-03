# GetMeHolidaysList

A modern web application to discover and search holidays around the world. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🔍 **Search Holidays**: Find holidays by country, year, month, day, and type
- 📅 **Today's Holidays**: See what holidays are happening today in multiple countries
- 🌍 **200+ Countries**: Support for all countries with ISO country codes
- 🎨 **Modern UI**: Clean, responsive design with country dropdowns
- 📱 **Mobile Friendly**: Works seamlessly on all devices

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: Calendarific API
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Calendarific API key ([Get one here](https://calendarific.com/api-documentation))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gtmhldylst
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
CALENDARIFIC_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
gtmhldylst/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API routes (replaces backend)
│   │   ├── lib/          # API client utilities
│   │   └── page.tsx      # Main landing page
│   ├── components/       # React components
│   └── lib/              # Services, types, utilities
├── public/               # Static assets
├── .env.local           # Environment variables (not committed)
└── package.json         # Dependencies
```

## API Endpoints

All endpoints are Next.js API routes:

- `GET /api/hldys` - Get holidays with filters
- `GET /api/tdy` - Get today's holidays for multiple countries
- `GET /api/countries` - Get HTML table of supported countries
- `GET /api/countries-json` - Get JSON list of countries (for dropdowns)

## Environment Variables

- `CALENDARIFIC_API_KEY` (required) - Your Calendarific API key
- `NEXT_PUBLIC_SUPABASE_URL` (optional) - For future Supabase features
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (optional) - For future Supabase features

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variable: `CALENDARIFIC_API_KEY`
4. Deploy!

The app is ready for Vercel deployment with zero configuration.

## Documentation

- **[Complete Project Documentation](./PROJECT_DOCUMENTATION.md)** - Comprehensive guide to folder structure, file purposes, and project organization
- **[Architecture Documentation](./ARCHITECTURE.md)** - System architecture, component diagrams, and data flow
- [Local Testing Guide](./LOCAL_TESTING_GUIDE.md) - Setup and testing instructions
- [API Migration Notes](./API_MIGRATION.md) - Migration from Spring Boot to Next.js
- [Attribution Guidance](./ATTRIBUTION_GUIDANCE.md) - Calendarific API attribution requirements

## License

This project uses the Calendarific API. Please refer to their terms of service for API usage.

# GetMeHolidaysList - Complete Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [File Purposes](#file-purposes)
4. [Technology Stack](#technology-stack)
5. [Architecture Overview](#architecture-overview)
6. [API Endpoints](#api-endpoints)
7. [Environment Variables](#environment-variables)
8. [Development Workflow](#development-workflow)

---

## Project Overview

**GetMeHolidaysList** is a modern web application that allows users to search and discover holidays from around the world. The application provides two main features:
- **Holiday Search**: Search holidays by country, year, month, day, and type
- **Today's Holidays**: View holidays happening today across multiple countries

The application is built as a single Next.js application (previously a monorepo with Spring Boot backend) and is optimized for deployment on Vercel.

---

## Folder Structure

```
gtmhldylst/
├── .next/                    # Next.js build output (generated, gitignored)
├── node_modules/             # NPM dependencies (gitignored)
├── public/                   # Static assets served at root
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/                      # Source code directory
│   ├── app/                  # Next.js App Router directory
│   │   ├── api/              # API routes (serverless functions)
│   │   │   ├── countries/
│   │   │   │   └── route.ts  # HTML endpoint for countries list
│   │   │   ├── countries-json/
│   │   │   │   └── route.ts  # JSON endpoint for countries (dropdowns)
│   │   │   ├── hldys/
│   │   │   │   └── route.ts  # Holiday search endpoint
│   │   │   └── tdy/
│   │   │       └── route.ts  # Today's holidays endpoint
│   │   ├── lib/              # Client-side API utilities
│   │   │   └── api.ts        # Frontend API client functions
│   │   ├── favicon.ico       # Site favicon
│   │   ├── globals.css       # Global CSS styles
│   │   ├── layout.tsx        # Root layout component
│   │   └── page.tsx          # Main landing page
│   ├── components/           # React UI components
│   │   ├── CountriesLink.tsx      # Link to countries list page
│   │   ├── CountrySelect.tsx      # Single country dropdown
│   │   ├── HelpModal.tsx          # Help/instructions modal
│   │   ├── HolidaySearchForm.tsx  # Holiday search form
│   │   ├── MultiCountrySelect.tsx # Multi-country selector
│   │   ├── ResultsDisplay.tsx    # HTML results renderer
│   │   └── TodayHolidaysForm.tsx  # Today's holidays form
│   └── lib/                  # Shared libraries and utilities
│       ├── services/         # External API services
│       │   ├── calendarific-client.ts  # Calendarific API client
│       │   └── countries-service.ts    # Countries data service
│       ├── types/            # TypeScript type definitions
│       │   └── calendarific.ts         # Calendarific API types
│       └── utils/            # Utility functions
│           ├── html-utils.ts           # HTML table generation
│           └── validation.ts           # Request validation
├── .env.local                # Environment variables (gitignored)
├── .gitignore                # Git ignore rules
├── API_MIGRATION.md          # API migration documentation
├── ATTRIBUTION_GUIDANCE.md   # Calendarific attribution info
├── eslint.config.mjs         # ESLint configuration
├── LOCAL_TESTING_GUIDE.md    # Local development guide
├── next.config.mjs           # Next.js configuration
├── next-env.d.ts             # Next.js TypeScript definitions
├── package.json              # NPM dependencies and scripts
├── package-lock.json         # NPM lock file
├── postcss.config.mjs        # PostCSS configuration
├── PROJECT_DOCUMENTATION.md  # This file
├── README.md                 # Project README
└── tsconfig.json             # TypeScript configuration
```

---

## File Purposes

### Root Level Files

#### Configuration Files

**`package.json`**
- Purpose: Defines project metadata, dependencies, and npm scripts
- Key Scripts:
  - `dev`: Start development server
  - `build`: Build production bundle
  - `start`: Start production server
  - `lint`: Run ESLint
- Dependencies: Next.js, React, TypeScript, Tailwind CSS, Supabase client

**`tsconfig.json`**
- Purpose: TypeScript compiler configuration
- Key Settings:
  - Path aliases: `@/*` maps to `./src/*`
  - Strict type checking enabled
  - React JSX support

**`next.config.mjs`**
- Purpose: Next.js framework configuration
- Features: React Compiler enabled
- Note: Proxy configuration removed (backend migrated to API routes)

**`eslint.config.mjs`**
- Purpose: ESLint linting rules configuration
- Uses: Next.js recommended ESLint config

**`postcss.config.mjs`**
- Purpose: PostCSS configuration for Tailwind CSS processing

**`.gitignore`**
- Purpose: Specifies files/folders to exclude from Git
- Includes: `node_modules`, `.next`, `.env.local`, build outputs

#### Documentation Files

**`README.md`**
- Purpose: Quick start guide and project overview
- Contents: Installation, features, basic usage

**`PROJECT_DOCUMENTATION.md`** (This file)
- Purpose: Comprehensive project documentation
- Contents: Complete folder structure, file purposes, architecture

**`API_MIGRATION.md`**
- Purpose: Documents migration from Spring Boot to Next.js API routes
- Contents: Migration rationale, endpoint mappings, changes

**`LOCAL_TESTING_GUIDE.md`**
- Purpose: Guide for local development and testing
- Contents: Setup instructions, testing procedures

**`ATTRIBUTION_GUIDANCE.md`**
- Purpose: Information about Calendarific API attribution requirements
- Contents: Attribution guidelines and legal considerations

---

### Source Code Files

#### App Router (`src/app/`)

**`layout.tsx`**
- Purpose: Root layout component wrapping all pages
- Features:
  - Sets up Google Fonts (Geist Sans, Geist Mono)
  - Applies global CSS
  - Defines page metadata
- Type: Server Component (default in App Router)

**`page.tsx`**
- Purpose: Main landing page component
- Features:
  - Tabbed interface (Search Holidays / Today's Holidays)
  - State management for results, loading, errors
  - Integrates all form components
  - Displays results and error messages
- Type: Client Component (uses React hooks)

**`globals.css`**
- Purpose: Global CSS styles and Tailwind directives
- Contents: Tailwind base, components, utilities imports

**`favicon.ico`**
- Purpose: Browser tab icon

#### API Routes (`src/app/api/`)

**`api/hldys/route.ts`**
- Purpose: Holiday search API endpoint
- Route: `GET /api/hldys`
- Parameters:
  - `cntry` (required): Country ISO code
  - `yyyy` (optional): Year
  - `mm` (optional): Month (1-12)
  - `dd` (optional): Day (1-31)
  - `typ` (optional): Holiday type filter
- Returns: HTML table string
- Features:
  - Request validation
  - Calls Calendarific API
  - Generates HTML table
  - Error handling with user-friendly messages

**`api/tdy/route.ts`**
- Purpose: Today's holidays API endpoint
- Route: `GET /api/tdy`
- Parameters:
  - `cntrys` (required): Comma-separated country codes
  - `typ` (optional): Holiday type filter
- Returns: HTML string with multiple tables (one per country)
- Features:
  - Multi-country support
  - Per-country error handling
  - Generates HTML tables for each country

**`api/countries/route.ts`**
- Purpose: Countries list HTML endpoint
- Route: `GET /api/countries`
- Returns: HTML table of all supported countries
- Use Case: Display full countries list page

**`api/countries-json/route.ts`**
- Purpose: Countries list JSON endpoint
- Route: `GET /api/countries-json`
- Returns: JSON array of countries with name and code
- Use Case: Populate dropdown components
- Features: Alphabetically sorted, error handling

#### Client API Utilities (`src/app/lib/`)

**`api.ts`**
- Purpose: Frontend API client functions
- Functions:
  - `fetchHolidays()`: Calls `/api/hldys`
  - Helper functions for API communication
- Features: Error handling, JSON error parsing

---

#### Components (`src/components/`)

**`HolidaySearchForm.tsx`**
- Purpose: Form component for searching holidays
- Features:
  - Country dropdown (single select)
  - Year, month, day inputs
  - Holiday type filter
  - Form validation
  - Loading states
  - Error handling
- Props: `onResults`, `onLoading`, `onError` callbacks

**`TodayHolidaysForm.tsx`**
- Purpose: Form component for today's holidays
- Features:
  - Multi-country selector
  - Holiday type filter
  - Form validation
  - Loading states
  - Error handling
- Props: `onResults`, `onLoading`, `onError` callbacks

**`CountrySelect.tsx`**
- Purpose: Single country dropdown component
- Features:
  - Fetches countries from API
  - Displays full country names
  - Shows selected country
  - Error display for API failures
  - Fallback country list
- Props: `value`, `onChange`, `required`, `label`, `placeholder`

**`MultiCountrySelect.tsx`**
- Purpose: Multi-country selector component
- Features:
  - Tag-based selection UI
  - Add/remove countries
  - Displays selected countries as tags
  - Error display for API failures
  - Fallback country list
- Props: `value` (comma-separated), `onChange`, `required`, `label`

**`ResultsDisplay.tsx`**
- Purpose: Renders HTML results from API
- Features:
  - Displays HTML tables
  - Styled with black borders/text
  - Responsive layout
- Props: `html` (HTML string)

**`HelpModal.tsx`**
- Purpose: Help/instructions modal dialog
- Features:
  - Toggle open/close
  - Usage instructions
  - Keyboard shortcuts info
  - Styled modal overlay
- Props: None (self-contained)

**`CountriesLink.tsx`**
- Purpose: Link component to countries list page
- Features: Styled link to `/api/countries`

---

#### Services (`src/lib/services/`)

**`calendarific-client.ts`**
- Purpose: Server-side client for Calendarific API
- Functions:
  - `getHolidays()`: Fetch holidays with filters
  - `getSupportedCountries()`: Fetch supported countries
  - `fetchCalendarific()`: Internal fetch wrapper
- Features:
  - API key management
  - Error parsing and user-friendly messages
  - Rate limit handling
  - Network error handling
  - Data transformation (Holiday → HolidayDto)
- Type: Server-side only (uses `process.env`)

**`countries-service.ts`**
- Purpose: Client-side service for countries data
- Functions:
  - `getCountries()`: Fetch countries list
- Features:
  - Calls `/api/countries-json`
  - Error handling
  - Fallback country list
  - Type definitions (`Country` interface)
- Type: Client-side (uses `fetch`)

---

#### Types (`src/lib/types/`)

**`calendarific.ts`**
- Purpose: TypeScript type definitions for Calendarific API
- Types:
  - `CalendarificResponse`: API response structure
  - `SupportedCountriesResponse`: Countries response
  - `Holiday`: Raw holiday data from API
  - `HolidayDto`: Transformed holiday data
  - `CountryDto`: Country data structure
- Usage: Type safety for API responses

---

#### Utilities (`src/lib/utils/`)

**`validation.ts`**
- Purpose: Request parameter validation
- Functions:
  - `validateRequest()`: Validates API request parameters
  - `InvalidRequestException`: Custom error class
- Features:
  - Country code validation
  - Date range validation
  - Year/month/day validation
  - Type validation

**`html-utils.ts`**
- Purpose: HTML table generation utilities
- Functions:
  - `buildHtmlTable()`: Generates HTML table from holiday data
  - `buildErrorTable()`: Generates error message table
- Features:
  - Styled HTML tables
  - Responsive design
  - Error message formatting
  - Page mode support (search vs today)

---

### Public Assets (`public/`)

**SVG Files**
- Purpose: Static SVG icons/assets
- Files: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`
- Usage: Referenced in components or Next.js defaults

---

## Technology Stack

### Core Framework
- **Next.js 16.1.1**: React framework with App Router
- **React 19.2.3**: UI library
- **TypeScript 5**: Type-safe JavaScript

### Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **PostCSS**: CSS processing

### External APIs
- **Calendarific API**: Holiday data provider
- **Supabase** (prepared but not used): Database/auth platform

### Development Tools
- **ESLint**: Code linting
- **React Compiler**: React optimization
- **Babel**: JavaScript transpilation

### Deployment
- **Vercel**: Hosting platform (optimized for Next.js)

---

## Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                         │
│  (React Components, Tailwind CSS, Client-side State)        │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP Requests
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                    Next.js Application                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              App Router (src/app/)                   │  │
│  │  ┌──────────────┐  ┌──────────────────────────────┐ │  │
│  │  │  Pages       │  │  API Routes                  │ │  │
│  │  │  (Client)    │  │  (Serverless Functions)     │ │  │
│  │  └──────────────┘  └──────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Services & Utilities (src/lib/)                │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │  │
│  │  │  Services    │  │  Types       │  │  Utils    │  │  │
│  │  └──────────────┘  └──────────────┘  └──────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ API Calls
                        │
┌───────────────────────▼─────────────────────────────────────┐
│              Calendarific API (External)                    │
│         https://calendarific.com/api/v2                      │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Interaction** → React Component
2. **Component** → Calls API route via `fetch()`
3. **API Route** → Validates request → Calls service
4. **Service** → Calls Calendarific API
5. **Calendarific API** → Returns holiday data
6. **Service** → Transforms data → Returns to API route
7. **API Route** → Generates HTML → Returns to component
8. **Component** → Displays results in UI

### Component Hierarchy

```
page.tsx (Home)
├── HelpModal
├── Tab Navigation
├── HolidaySearchForm
│   └── CountrySelect
├── TodayHolidaysForm
│   └── MultiCountrySelect
└── ResultsDisplay
```

---

## API Endpoints

### Internal API Routes (Next.js)

| Endpoint | Method | Purpose | Parameters | Returns |
|----------|--------|---------|------------|---------|
| `/api/hldys` | GET | Search holidays | `cntry`, `yyyy`, `mm`, `dd`, `typ` | HTML table |
| `/api/tdy` | GET | Today's holidays | `cntrys`, `typ` | HTML (multiple tables) |
| `/api/countries` | GET | Countries list (HTML) | None | HTML table |
| `/api/countries-json` | GET | Countries list (JSON) | None | JSON array |

### External API (Calendarific)

| Endpoint | Method | Purpose | Authentication |
|----------|--------|---------|----------------|
| `/holidays` | GET | Get holidays | API key in query |
| `/countries` | GET | Get countries | API key in query |

---

## Environment Variables

### Required

**`CALENDARIFIC_API_KEY`**
- Purpose: Calendarific API authentication key
- Scope: Server-side only (used in API routes)
- Location: `.env.local` (local), Vercel Environment Variables (production)
- How to get: [Calendarific API Documentation](https://calendarific.com/api-documentation)

### Optional (Prepared for Future Use)

**`NEXT_PUBLIC_SUPABASE_URL`**
- Purpose: Supabase project URL
- Scope: Client-side (NEXT_PUBLIC prefix)
- Status: Not currently used

**`NEXT_PUBLIC_SUPABASE_ANON_KEY`**
- Purpose: Supabase anonymous key
- Scope: Client-side (NEXT_PUBLIC prefix)
- Status: Not currently used

---

## Development Workflow

### Local Development

1. **Setup**
   ```bash
   npm install
   cp .env.local.example .env.local  # Create env file
   # Add CALENDARIFIC_API_KEY to .env.local
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   - Server runs on `http://localhost:3000`
   - Hot reload enabled

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

### Code Organization Principles

1. **Server Components by Default**: Use server components unless hooks/state needed
2. **API Routes**: All backend logic in `/api` routes
3. **Type Safety**: Strict TypeScript, no `any` types
4. **Error Handling**: User-friendly error messages throughout
5. **Reusable Components**: Small, focused components
6. **Service Layer**: External API calls in services, not components

### File Naming Conventions

- **Components**: PascalCase (e.g., `HolidaySearchForm.tsx`)
- **Utilities**: kebab-case (e.g., `html-utils.ts`)
- **Types**: kebab-case (e.g., `calendarific.ts`)
- **API Routes**: `route.ts` in folder named after endpoint

---

## Deployment Checklist

Before pushing to GitHub:

- [x] All environment variables documented
- [x] `.env.local` in `.gitignore`
- [x] No hardcoded secrets
- [x] Error handling implemented
- [x] TypeScript types complete
- [x] Documentation complete
- [x] README updated
- [x] Build succeeds (`npm run build`)

---

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Calendarific API Documentation](https://calendarific.com/api-documentation)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

**Last Updated**: 2024
**Project Version**: 0.1.0


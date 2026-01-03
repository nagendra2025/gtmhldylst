# GetMeHolidaysList - Architecture Documentation

## Table of Contents
1. [System Architecture](#system-architecture)
2. [Component Architecture](#component-architecture)
3. [Data Flow Diagrams](#data-flow-diagrams)
4. [API Architecture](#api-architecture)
5. [Deployment Architecture](#deployment-architecture)

---

## System Architecture

### High-Level System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Browser (User Interface)                    │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │   React      │  │   Tailwind   │  │   Next.js    │ │  │
│  │  │ Components   │  │     CSS      │  │   Client     │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │  │
│  │                                                          │  │
│  │  • HolidaySearchForm    • TodayHolidaysForm            │  │
│  │  • CountrySelect         • MultiCountrySelect           │  │
│  │  • ResultsDisplay        • HelpModal                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                │ HTTP/HTTPS
                                │ REST API Calls
                                │
┌───────────────────────────────▼─────────────────────────────────┐
│                      NEXT.JS APPLICATION                         │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              App Router (src/app/)                       │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │         Pages (Client Components)                  │  │  │
│  │  │  • page.tsx (Home/Landing)                        │  │  │
│  │  │  • layout.tsx (Root Layout)                       │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │      API Routes (Serverless Functions)          │  │  │
│  │  │  • /api/hldys      → Holiday Search              │  │  │
│  │  │  • /api/tdy        → Today's Holidays            │  │  │
│  │  │  • /api/countries  → Countries List (HTML)       │  │  │
│  │  │  • /api/countries-json → Countries List (JSON)  │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         Business Logic Layer (src/lib/)                  │  │
│  │                                                          │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │  Services    │  │    Types     │  │    Utils     │ │  │
│  │  │              │  │              │  │              │ │  │
│  │  │ • calendarific│  │ • calendarific│  │ • validation │ │  │
│  │  │   -client    │  │   .ts         │  │ • html-utils │ │  │
│  │  │ • countries  │  │               │  │              │ │  │
│  │  │   -service   │  │               │  │              │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                │ HTTPS API Calls
                                │ (with API Key)
                                │
┌───────────────────────────────▼─────────────────────────────────┐
│                    EXTERNAL SERVICES                            │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            Calendarific API                               │  │
│  │  https://calendarific.com/api/v2                         │  │
│  │                                                          │  │
│  │  • /holidays    → Get holidays by filters                │  │
│  │  • /countries   → Get supported countries                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### Component Hierarchy Tree

```
RootLayout (layout.tsx)
│
└── HomePage (page.tsx) [Client Component]
    │
    ├── HelpModal
    │   └── (Modal Content)
    │
    ├── Tab Navigation
    │   ├── "Search Holidays" Tab
    │   └── "Today's Holidays" Tab
    │
    ├── HolidaySearchForm [When "Search" tab active]
    │   ├── CountrySelect
    │   │   └── (Dropdown with countries)
    │   ├── Year Input
    │   ├── Month Input
    │   ├── Day Input
    │   ├── Type Filter
    │   └── Search Button
    │
    ├── TodayHolidaysForm [When "Today" tab active]
    │   ├── MultiCountrySelect
    │   │   └── (Tag-based multi-select)
    │   ├── Type Filter
    │   └── Search Button
    │
    ├── Loading Indicator
    │
    ├── Error Display
    │   └── (Error message with icon)
    │
    └── ResultsDisplay
        └── (HTML table renderer)
```

### Component Communication Flow

```
┌─────────────────┐
│  User Action    │
│  (Form Submit)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Form Component  │
│ (Validates)     │
└────────┬────────┘
         │
         │ Calls onLoading(true)
         │
         ▼
┌─────────────────┐
│  Parent Page    │
│  (Sets loading) │
└────────┬────────┘
         │
         │ Calls API
         │
         ▼
┌─────────────────┐
│  API Route      │
│  (Processes)    │
└────────┬────────┘
         │
         │ Returns HTML/Error
         │
         ▼
┌─────────────────┐
│  Form Component │
│  (Receives)     │
└────────┬────────┘
         │
         │ Calls onResults() or onError()
         │
         ▼
┌─────────────────┐
│  Parent Page    │
│  (Updates State)│
└────────┬────────┘
         │
         │ Renders
         │
         ▼
┌─────────────────┐
│ ResultsDisplay  │
│  (Shows HTML)   │
└─────────────────┘
```

---

## Data Flow Diagrams

### Holiday Search Flow

```
┌──────────────┐
│    User      │
│  (Browser)   │
└──────┬───────┘
       │
       │ 1. Fills form & clicks "Search"
       │
       ▼
┌─────────────────────────┐
│ HolidaySearchForm       │
│ • Validates inputs      │
│ • Calls onLoading(true) │
└──────┬──────────────────┘
       │
       │ 2. fetch('/api/hldys?cntry=US&yyyy=2024')
       │
       ▼
┌─────────────────────────┐
│ /api/hldys (route.ts)   │
│ • Validates params      │
│ • Calls validateRequest │
└──────┬──────────────────┘
       │
       │ 3. getHolidays('US', 2024, ...)
       │
       ▼
┌─────────────────────────┐
│ calendarific-client.ts  │
│ • Builds API URL        │
│ • Adds API key          │
│ • Calls Calendarific    │
└──────┬──────────────────┘
       │
       │ 4. GET https://calendarific.com/api/v2/holidays?...
       │
       ▼
┌─────────────────────────┐
│  Calendarific API       │
│ • Validates request     │
│ • Returns JSON           │
└──────┬──────────────────┘
       │
       │ 5. JSON Response
       │
       ▼
┌─────────────────────────┐
│ calendarific-client.ts  │
│ • Transforms data       │
│ • Returns HolidayDto[]  │
└──────┬──────────────────┘
       │
       │ 6. HolidayDto[]
       │
       ▼
┌─────────────────────────┐
│ /api/hldys (route.ts)   │
│ • Calls buildHtmlTable  │
│ • Returns HTML string   │
└──────┬──────────────────┘
       │
       │ 7. HTML Response
       │
       ▼
┌─────────────────────────┐
│ HolidaySearchForm       │
│ • Calls onResults(html) │
└──────┬──────────────────┘
       │
       │ 8. Updates state
       │
       ▼
┌─────────────────────────┐
│ HomePage (page.tsx)     │
│ • Sets results state    │
│ • Sets loading(false)   │
└──────┬──────────────────┘
       │
       │ 9. Renders
       │
       ▼
┌─────────────────────────┐
│ ResultsDisplay          │
│ • Renders HTML table    │
└─────────────────────────┘
```

### Error Handling Flow

```
┌─────────────────────────┐
│  Any Layer              │
│  (Error Occurs)         │
└──────┬──────────────────┘
       │
       │ Throws Error
       │
       ▼
┌─────────────────────────┐
│ Error Handler           │
│ • Catches error         │
│ • Parses error message  │
└──────┬──────────────────┘
       │
       │
       ├─── Rate Limit (429) ────► "API rate limit exceeded..."
       │
       ├─── Invalid API Key (401) ────► "Invalid API key..."
       │
       ├─── Network Error ────► "Network error: Unable to connect..."
       │
       ├─── Validation Error ────► "Invalid request..."
       │
       └─── Unknown Error ────► "Failed to fetch..."
       │
       │
       ▼
┌─────────────────────────┐
│ Error Response          │
│ • JSON: {error: "..."}  │
│ • Status Code: 4xx/5xx  │
└──────┬──────────────────┘
       │
       │ Returns to client
       │
       ▼
┌─────────────────────────┐
│ Frontend Component      │
│ • Parses error          │
│ • Calls onError(msg)    │
└──────┬──────────────────┘
       │
       │ Updates state
       │
       ▼
┌─────────────────────────┐
│ Error Display UI        │
│ • Red error box         │
│ • User-friendly message │
└─────────────────────────┘
```

---

## API Architecture

### API Route Structure

```
/api/
│
├── hldys/
│   └── route.ts
│       └── GET handler
│           ├── Validates request
│           ├── Calls getHolidays()
│           ├── Generates HTML
│           └── Returns HTML or JSON error
│
├── tdy/
│   └── route.ts
│       └── GET handler
│           ├── Validates request
│           ├── Loops through countries
│           ├── Calls getHolidays() per country
│           ├── Generates HTML tables
│           └── Returns HTML or JSON error
│
├── countries/
│   └── route.ts
│       └── GET handler
│           ├── Calls getSupportedCountries()
│           ├── Generates HTML table
│           └── Returns HTML
│
└── countries-json/
    └── route.ts
        └── GET handler
            ├── Calls getSupportedCountries()
            ├── Transforms to JSON
            └── Returns JSON or error
```

### Service Layer Architecture

```
┌─────────────────────────────────────────┐
│         Service Layer                  │
│  (src/lib/services/)                   │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌──────────────────┐   ┌──────────────────┐
│ calendarific-    │   │ countries-       │
│ client.ts        │   │ service.ts       │
│                  │   │                  │
│ [Server-side]    │   │ [Client-side]    │
│                  │   │                  │
│ • getHolidays()  │   │ • getCountries() │
│ • getSupported   │   │                  │
│   Countries()    │   │                  │
│ • fetchCalendarific()│                  │
└──────────────────┘   └──────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌──────────────────┐   ┌──────────────────┐
│ Calendarific API │   │ /api/countries-  │
│ (External)       │   │ json             │
└──────────────────┘   └──────────────────┘
```

---

## Deployment Architecture

### Vercel Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Vercel Platform                      │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Edge Network (Global CDN)                 │  │
│  │  • Static assets cached                          │  │
│  │  • Fast global delivery                          │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Next.js Runtime                          │  │
│  │                                                   │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │  Static Pages (Pre-rendered)               │  │  │
│  │  │  • page.tsx                                │  │  │
│  │  │  • layout.tsx                              │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │  API Routes (Serverless Functions)         │  │  │
│  │  │  • /api/hldys                               │  │  │
│  │  │  • /api/tdy                                 │  │  │
│  │  │  • /api/countries                           │  │  │
│  │  │  • /api/countries-json                      │  │  │
│  │  │                                             │  │  │
│  │  │  [Auto-scaling, per-request execution]     │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Environment Variables                    │  │
│  │  • CALENDARIFIC_API_KEY (Server-side only)      │  │
│  └──────────────────────────────────────────────────┘  │
└───────────────────────────┬──────────────────────────────┘
                            │
                            │ HTTPS API Calls
                            │
┌───────────────────────────▼──────────────────────────────┐
│              Calendarific API (External)                 │
│  https://calendarific.com/api/v2                         │
└──────────────────────────────────────────────────────────┘
```

### Request Lifecycle in Production

```
1. User Request
   │
   ▼
2. Vercel Edge Network (CDN)
   │
   ├── Static Asset? ──► Serve from CDN (instant)
   │
   └── Dynamic Route? ──►
       │
       ▼
3. Next.js Runtime
   │
   ├── Page Route? ──► Render page (SSR/SSG)
   │
   └── API Route? ──►
       │
       ▼
4. Serverless Function Execution
   │
   ├── Validate request
   ├── Call service layer
   ├── Call Calendarific API
   ├── Process response
   └── Return result
       │
       ▼
5. Response to User
   │
   └── HTML/JSON/Error
```

---

## Security Architecture

### Security Layers

```
┌─────────────────────────────────────────┐
│         Security Measures               │
└─────────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│ API Key  │  │ Input    │  │ Error    │
│ Security │  │ Validation│  │ Handling │
│          │  │          │  │          │
│ • Server │  │ • Type   │  │ • No     │
│   side   │  │   checks │  │   secrets │
│   only   │  │ • Range  │  │   leaked │
│ • Env    │  │   checks │  │ • User-  │
│   vars   │  │ • Format │  │   friendly│
│          │  │   checks │  │   messages│
└──────────┘  └──────────┘  └──────────┘
```

### Data Flow Security

1. **API Key Protection**
   - Stored in environment variables (never in code)
   - Server-side only (not exposed to client)
   - Vercel environment variables (encrypted)

2. **Input Validation**
   - All inputs validated before API calls
   - Type checking (TypeScript)
   - Range validation (dates, numbers)
   - Format validation (country codes)

3. **Error Handling**
   - No sensitive data in error messages
   - User-friendly error messages
   - Proper HTTP status codes

---

## Performance Architecture

### Optimization Strategies

```
┌─────────────────────────────────────────┐
│      Performance Optimizations           │
└─────────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Next.js  │  │ Vercel   │  │ Code     │
│ Features │  │ Platform │  │ Level    │
│          │  │          │  │          │
│ • SSR    │  │ • CDN    │  │ • Lazy   │
│ • SSG    │  │ • Edge   │  │   loading│
│ • ISR    │  │   caching│  │ • Code   │
│          │  │ • Auto-  │  │   splitting│
│          │  │   scaling│  │ • Memo    │
└──────────┘  └──────────┘  └──────────┘
```

---

## Summary

### Key Architectural Decisions

1. **Single Next.js Application**: Migrated from monorepo to single app for simpler deployment
2. **API Routes**: Backend logic in Next.js API routes (serverless functions)
3. **Service Layer**: Separation of concerns with dedicated service files
4. **Type Safety**: Full TypeScript coverage for type safety
5. **Error Handling**: Comprehensive error handling at all layers
6. **Component-Based UI**: Reusable React components
7. **Serverless Deployment**: Optimized for Vercel's serverless platform

### Technology Choices Rationale

- **Next.js**: Full-stack React framework, excellent Vercel integration
- **TypeScript**: Type safety, better developer experience
- **Tailwind CSS**: Rapid UI development, consistent styling
- **Calendarific API**: Reliable holiday data provider
- **Vercel**: Zero-config deployment, auto-scaling, global CDN

---

**Last Updated**: 2024
**Architecture Version**: 1.0


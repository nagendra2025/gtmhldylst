// JSON endpoint for countries (for dropdown use)

import { NextResponse } from 'next/server';
import { getSupportedCountries } from '@/lib/services/calendarific-client';

export async function GET() {
  try {
    const countries = await getSupportedCountries();

    // Transform to simple format
    const countryList = countries.map((c) => ({
      name: c.country_name,
      code: c.iso3166,
    }));

    // Sort alphabetically
    countryList.sort((a, b) => a.name.localeCompare(b.name));

    return NextResponse.json({ countries: countryList });
  } catch (error) {
    console.error('Error in /api/countries-json:', error);
    
    let errorMessage = 'Failed to fetch countries list. Please try again.';
    let statusCode = 500;
    
    if (error instanceof Error) {
      errorMessage = error.message;
      
      if (errorMessage.includes('rate limit') || errorMessage.includes('429')) {
        statusCode = 429;
      } else if (errorMessage.includes('Invalid API key') || errorMessage.includes('401')) {
        statusCode = 401;
      } else if (errorMessage.includes('Network error')) {
        statusCode = 503;
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}


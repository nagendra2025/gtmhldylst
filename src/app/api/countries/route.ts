// Next.js API route: /api/countries
// Replaces Spring Boot /api/countries endpoint

import { NextResponse } from 'next/server';
import { getSupportedCountries } from '@/lib/services/calendarific-client';
import { build8ColCountryTable } from '@/lib/utils/html-utils';

export async function GET() {
  try {
    const countries = await getSupportedCountries();

    // Transform to CountryDto format
    const countryDtos = countries.map((c) => ({
      country_name: c.country_name,
      iso3166: c.iso3166,
    }));

    const html = build8ColCountryTable(countryDtos);

    return new NextResponse(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (error) {
    console.error('Error in /api/countries:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}


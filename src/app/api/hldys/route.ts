// Next.js API route: /api/hldys
// Replaces Spring Boot /api/hldys endpoint

import { NextRequest, NextResponse } from 'next/server';
import { getHolidays } from '@/lib/services/calendarific-client';
import { validateRequest, InvalidRequestException } from '@/lib/utils/validation';
import { buildHtmlTable, PageMode } from '@/lib/utils/html-utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const cntry = searchParams.get('cntry');
    const yyyy = searchParams.get('yyyy');
    const mm = searchParams.get('mm');
    const dd = searchParams.get('dd');
    const typ = searchParams.get('typ');

    if (!cntry) {
      return NextResponse.json({ error: 'Country code (cntry) is required' }, { status: 400 });
    }

    const year = yyyy ? parseInt(yyyy, 10) : new Date().getFullYear();
    const month = mm ? parseInt(mm, 10) : null;
    const day = dd ? parseInt(dd, 10) : null;
    const type = typ || null;

    // Validate request
    try {
      validateRequest(cntry, year, month, day);
    } catch (error) {
      if (error instanceof InvalidRequestException) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      throw error;
    }

    // Get holidays
    const holidays = await getHolidays(cntry, year, month, day, type);

    // Build HTML table
    const htmlTable = buildHtmlTable(holidays, cntry, year, type, PageMode.HOLIDAYS);

    return new NextResponse(htmlTable, {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (error) {
    console.error('Error in /api/hldys:', error);
    
    // Parse error message for user-friendly display
    let errorMessage = 'Failed to fetch holidays. Please try again.';
    let statusCode = 500;
    
    if (error instanceof Error) {
      errorMessage = error.message;
      
      // Set appropriate status codes based on error type
      if (errorMessage.includes('rate limit') || errorMessage.includes('429')) {
        statusCode = 429;
      } else if (errorMessage.includes('Invalid API key') || errorMessage.includes('401')) {
        statusCode = 401;
      } else if (errorMessage.includes('Invalid request') || errorMessage.includes('400')) {
        statusCode = 400;
      } else if (errorMessage.includes('Network error')) {
        statusCode = 503; // Service Unavailable
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}


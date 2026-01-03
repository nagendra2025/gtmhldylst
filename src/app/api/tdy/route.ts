// Next.js API route: /api/tdy
// Replaces Spring Boot /api/tdy endpoint

import { NextRequest, NextResponse } from 'next/server';
import { getHolidays } from '@/lib/services/calendarific-client';
import { buildHtmlTable, buildErrorTable, PageMode } from '@/lib/utils/html-utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const cntrys = searchParams.get('cntrys');
    const typ = searchParams.get('typ');

    if (!cntrys) {
      return NextResponse.json(
        { error: 'Country codes (cntrys) are required (comma-separated)' },
        { status: 400 }
      );
    }

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = today.getMonth() + 1;
    const dd = today.getDate();

    const sb: string[] = ['<html><body>'];

    // Process each country
    const countryCodes = cntrys.split(',').map((c) => c.trim()).filter((c) => c !== '');

    for (const code of countryCodes) {
      // Per-country validation
      if (code.length !== 2) {
        sb.push(buildErrorTable(code, `${code} is not available. Only 2-letter ISO country codes are allowed.`, yyyy));
        sb.push('<br><br>');
        continue;
      }

      try {
        const holidaysForCountry = await getHolidays(code, yyyy, mm, dd, typ || null);
        sb.push(buildHtmlTable(holidaysForCountry, code.toUpperCase(), yyyy, typ || null, PageMode.TODAY));
        sb.push('<br><br>');
      } catch (error) {
        console.error(`Error fetching holidays for ${code}:`, error);
        
        // Extract user-friendly error message
        let errorMsg = 'Unable to fetch holidays at this time.';
        if (error instanceof Error) {
          errorMsg = error.message;
        }
        
        sb.push(buildErrorTable(code, errorMsg, yyyy));
        sb.push('<br><br>');
      }
    }

    sb.push('</body></html>');

    return new NextResponse(sb.join(''), {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (error) {
    console.error('Error in /api/tdy:', error);
    
    let errorMessage = 'Failed to fetch today\'s holidays. Please try again.';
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


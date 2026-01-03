// Calendarific API client - server-side only

import type {
  CalendarificResponse,
  SupportedCountriesResponse,
  Holiday,
  HolidayDto,
} from '../types/calendarific';

const CALENDARIFIC_BASE_URL = 'https://calendarific.com/api/v2';

async function fetchCalendarific<T>(endpoint: string, params: URLSearchParams): Promise<T> {
  const apiKey = process.env.CALENDARIFIC_API_KEY;
  if (!apiKey) {
    throw new Error('Calendarific API key is not configured. Please set CALENDARIFIC_API_KEY environment variable.');
  }

  params.set('api_key', apiKey);
  const url = `${CALENDARIFIC_BASE_URL}${endpoint}?${params.toString()}`;

  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
    });
  } catch (error) {
    // Network errors (no internet, DNS failure, etc.)
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to Calendarific API. Please check your internet connection.');
    }
    throw new Error('Failed to connect to Calendarific API. Please try again later.');
  }

  if (!response.ok) {
    let errorMessage = 'Failed to fetch data from Calendarific API';
    
    try {
      const errorData = await response.json();
      
      // Parse Calendarific error response
      if (errorData?.meta?.error_detail) {
        errorMessage = errorData.meta.error_detail;
      } else if (errorData?.meta?.error_type) {
        errorMessage = `Calendarific API error: ${errorData.meta.error_type}`;
      }
      
      // Handle specific error codes
      if (response.status === 429 || errorData?.meta?.code === 429) {
        errorMessage = 'API rate limit exceeded. Please wait a few minutes and try again, or upgrade your Calendarific plan for higher limits.';
      } else if (response.status === 401 || errorData?.meta?.code === 401) {
        errorMessage = 'Invalid API key. Please check your CALENDARIFIC_API_KEY configuration.';
      } else if (response.status === 400 || errorData?.meta?.code === 400) {
        errorMessage = errorData.meta.error_detail || 'Invalid request. Please check your parameters.';
      } else if (response.status === 500 || errorData?.meta?.code === 500) {
        errorMessage = 'Calendarific API is temporarily unavailable. Please try again later.';
      }
    } catch {
      // If JSON parsing fails, try to extract error from text
      try {
        const errorText = await response.text();
        if (errorText) {
          const parsed = JSON.parse(errorText);
          if (parsed?.meta?.error_detail) {
            errorMessage = parsed.meta.error_detail;
          } else if (parsed?.meta?.error_type) {
            errorMessage = `Calendarific API error: ${parsed.meta.error_type}`;
          }
        }
      } catch {
        // Fallback to status-based message
        if (response.status === 429) {
          errorMessage = 'API rate limit exceeded. Please wait a few minutes and try again.';
        } else if (response.status === 401) {
          errorMessage = 'Invalid API key. Please check your configuration.';
        } else {
          errorMessage = `API error: ${response.status} ${response.statusText}`;
        }
      }
    }
    
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function getHolidays(
  country: string,
  year: number,
  month: number | null,
  day: number | null,
  type: string | null
): Promise<HolidayDto[]> {
  const params = new URLSearchParams();
  params.set('country', country);
  params.set('year', year.toString());

  if (month !== null) params.set('month', month.toString());
  if (day !== null) params.set('day', day.toString());
  if (type !== null && type.trim() !== '') params.set('type', type);

  const response: CalendarificResponse = await fetchCalendarific('/holidays', params);

  if (!response?.response?.holidays) {
    return [];
  }

  // Transform to HolidayDto
  const dtos = response.response.holidays
    .map((holiday: Holiday) => {
      const dateIso = holiday.date?.iso || '';
      if (!dateIso) return null;

      return {
        name: holiday.name || '',
        description: holiday.description || '',
        countryCode: holiday.country?.id || '',
        countryName: holiday.country?.name || '',
        date: dateIso,
        types: holiday.type || [],
      };
    })
    .filter((dto): dto is HolidayDto => dto !== null && dto.date !== '');

  // Deduplicate by date (keep first occurrence)
  const deduplicatedMap = dtos.reduce((acc: Map<string, HolidayDto>, dto) => {
    if (!acc.has(dto.date)) {
      acc.set(dto.date, dto);
    }
    return acc;
  }, new Map());

  return Array.from(deduplicatedMap.values());
}

export async function getSupportedCountries(): Promise<
  Array<{ country_name: string; iso3166: string }>
> {
  const params = new URLSearchParams();
  const response: SupportedCountriesResponse = await fetchCalendarific('/countries', params);

  if (!response?.response?.countries) {
    return [];
  }

  return response.response.countries.map((country) => ({
    country_name: country.country_name || '',
    iso3166: country['iso-3166'] || '',
  }));
}


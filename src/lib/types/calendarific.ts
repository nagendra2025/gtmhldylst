// TypeScript types for Calendarific API responses

export interface Country {
  country_name: string;
  'iso-3166': string;
}

export interface CountryDto {
  country_name: string;
  iso3166: string;
}

export interface HolidayDate {
  iso: string;
  datetime: {
    year: number;
    month: number;
    day: number;
  };
}

export interface Holiday {
  name: string;
  description: string;
  country: {
    id: string;
    name: string;
  };
  date: HolidayDate;
  type: string[];
  primary_type?: string;
  canonical_url?: string;
  urlid?: string;
  locations?: string;
  states?: unknown;
}

export interface HolidayResponse {
  holidays: Holiday[];
}

export interface CalendarificResponse {
  meta?: {
    code?: number;
  };
  response: HolidayResponse;
}

export interface SupportedCountriesResponse {
  response: {
    countries: Country[];
  };
}

export interface HolidayDto {
  name: string;
  description: string;
  countryCode: string;
  countryName: string;
  date: string; // ISO yyyy-MM-dd
  types: string[];
}


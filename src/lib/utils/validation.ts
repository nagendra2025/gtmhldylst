// Validation utilities ported from Java backend

export class InvalidRequestException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidRequestException';
  }
}

export function validateRequest(
  country: string,
  year: number,
  month: number | null,
  day: number | null
): void {
  if (!country || country.trim() === '') {
    throw new InvalidRequestException('Country code is required.');
  }
  
  if (country.length !== 2) {
    throw new InvalidRequestException("Country code must be a 2-letter ISO code, e.g. 'CA'.");
  }

  // Reasonable year range
  if (year < 1900 || year > 2100) {
    throw new InvalidRequestException('Year must be between 1900 and 2100.');
  }

  if (month !== null) {
    if (month < 1 || month > 12) {
      throw new InvalidRequestException(`Invalid month: ${month}. Allowed range is 1–12.`);
    }

    if (day !== null) {
      if (day < 1) {
        throw new InvalidRequestException(`Invalid day: ${day}. Day must be >= 1.`);
      }
      
      // Validate real calendar date
      const date = new Date(year, month - 1, day);
      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
      ) {
        const lastDay = new Date(year, month, 0).getDate();
        throw new InvalidRequestException(
          `Invalid date: ${year}-${month}-${day}. Max day for this month is ${lastDay}.`
        );
      }
    }
  } else if (day !== null) {
    // day provided without month – ambiguous
    throw new InvalidRequestException('Day cannot be provided without month.');
  }
}


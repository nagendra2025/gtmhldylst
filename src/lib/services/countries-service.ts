// Service to fetch countries from the API

export interface Country {
  name: string;
  code: string;
}

export async function getCountries(): Promise<Country[]> {
  try {
    const response = await fetch('/api/countries-json');
    
    if (!response.ok) {
      // Try to get error message from response
      let errorMessage = 'Failed to fetch countries';
      try {
        const errorData = await response.json();
        if (errorData.error) {
          errorMessage = errorData.error;
          console.error('Error fetching countries:', errorData.error);
        }
      } catch {
        // If JSON parsing fails, use status-based message
        if (response.status === 429) {
          errorMessage = 'API rate limit exceeded. Please wait a few minutes and try again, or upgrade your Calendarific plan for higher limits.';
        } else if (response.status === 401) {
          errorMessage = 'Invalid API key. Please check your CALENDARIFIC_API_KEY configuration.';
        } else {
          errorMessage = `Failed to fetch countries: ${response.status} ${response.statusText}`;
        }
      }
      
      // Always throw with the actual error message so it can be displayed in UI
      throw new Error(errorMessage);
    }
    
    const data = await response.json();
    return data.countries || [];
  } catch (error) {
    console.error('Error fetching countries:', error);
    
    // Re-throw the error so components can display it
    if (error instanceof Error) {
      throw error;
    }
    
    // Fallback: return a list of common countries only for unexpected errors
    // But this should rarely happen since we're throwing errors above
    return [
      { name: 'Canada', code: 'CA' },
      { name: 'United States', code: 'US' },
      { name: 'India', code: 'IN' },
      { name: 'United Kingdom', code: 'GB' },
      { name: 'Australia', code: 'AU' },
      { name: 'Germany', code: 'DE' },
      { name: 'France', code: 'FR' },
      { name: 'Japan', code: 'JP' },
      { name: 'China', code: 'CN' },
      { name: 'Brazil', code: 'BR' },
    ];
  }
}


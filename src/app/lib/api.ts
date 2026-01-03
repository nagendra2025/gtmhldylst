export async function fetchHolidays(params: {
    cntry: string;
    yyyy?: number;
    mm?: number;
    dd?: number;
    typ?: string;
  }) {
    const sp = new URLSearchParams();
    sp.set("cntry", params.cntry);
    if (params.yyyy) sp.set("yyyy", String(params.yyyy));
    if (params.mm) sp.set("mm", String(params.mm));
    if (params.dd) sp.set("dd", String(params.dd));
    if (params.typ) sp.set("typ", params.typ);
  
    let res: Response;
    try {
      res = await fetch(`/api/hldys?${sp.toString()}`);
    } catch (error) {
      // Network errors
      if (error instanceof TypeError) {
        throw new Error('Network error: Unable to connect to the server. Please check your internet connection.');
      }
      throw new Error('Failed to fetch holidays. Please try again.');
    }
    
    if (!res.ok) {
      // Try to parse JSON error response
      try {
        const errorData = await res.json();
        throw new Error(errorData.error || `Error: ${res.status}`);
      } catch (parseError) {
        // If parsing fails, use status-based message
        if (res.status === 429) {
          throw new Error('API rate limit exceeded. Please wait a few minutes and try again.');
        } else if (res.status === 401) {
          throw new Error('Authentication error. Please check API configuration.');
        } else if (res.status === 400) {
          throw new Error('Invalid request. Please check your search parameters.');
        } else if (res.status >= 500) {
          throw new Error('Server error. Please try again later.');
        }
        throw new Error(`Error: ${res.status} ${res.statusText}`);
      }
    }
    
    return res.text(); // API returns HTML tables
  }
  
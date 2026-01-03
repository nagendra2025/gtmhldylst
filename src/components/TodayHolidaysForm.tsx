'use client';

import { useState } from 'react';
import MultiCountrySelect from './MultiCountrySelect';

interface TodayHolidaysFormProps {
  onResults: (html: string) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string) => void;
}

export default function TodayHolidaysForm({ onResults, onLoading, onError }: TodayHolidaysFormProps) {
  const [countries, setCountries] = useState('');
  const [type, setType] = useState('');

  const holidayTypes = [
    { value: '', label: 'All Types' },
    { value: 'national', label: 'National' },
    { value: 'religious', label: 'Religious' },
    { value: 'observance', label: 'Observance' },
    { value: 'local', label: 'Local' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!countries.trim()) {
      onError('At least one country code is required');
      return;
    }

    onLoading(true);
    onError('');

    try {
      const params = new URLSearchParams();
      params.set('cntrys', countries.toUpperCase().trim());
      if (type) params.set('typ', type);

      let res: Response;
      try {
        res = await fetch(`/api/tdy?${params.toString()}`);
      } catch (error) {
        // Network errors
        if (error instanceof TypeError) {
          throw new Error('Network error: Unable to connect to the server. Please check your internet connection.');
        }
        throw new Error('Failed to fetch today\'s holidays. Please try again.');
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
          } else if (res.status >= 500) {
            throw new Error('Server error. Please try again later.');
          }
          throw new Error(`Error: ${res.status} ${res.statusText}`);
        }
      }
      
      const html = await res.text();
      onResults(html);
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Failed to fetch today\'s holidays');
    } finally {
      onLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <MultiCountrySelect
          value={countries}
          onChange={setCountries}
          required
          label="Countries"
        />
      </div>

      <div>
        <label htmlFor="typ-today" className="block text-sm font-medium text-gray-700 mb-1">
          Holiday Type (Optional)
        </label>
        <select
          id="typ-today"
          value={type}
          onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
        >
          {holidayTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
      >
        Get Today's Holidays
      </button>
    </form>
  );
}


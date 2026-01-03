'use client';

import { useEffect, useState } from 'react';
import { getCountries, type Country } from '@/lib/services/countries-service';

interface CountrySelectProps {
  value: string;
  onChange: (code: string) => void;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

export default function CountrySelect({
  value,
  onChange,
  required = false,
  label = 'Country',
  placeholder = 'Select a country',
}: CountrySelectProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    getCountries()
      .then((data) => {
        setCountries(data);
        setLoading(false);
        setError('');
      })
      .catch((error) => {
        console.error('Error loading countries:', error);
        setLoading(false);
        
        // Display the error message in UI
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('Failed to load countries list');
        }
        
        // Try to get fallback countries (this will also fail if rate limited, but that's okay)
        getCountries()
          .then((fallback) => {
            setCountries(fallback);
            // Clear error if we got fallback countries
            setError('');
          })
          .catch(() => {
            // If fallback also fails, show a minimal list
            setCountries([
              { name: 'Canada', code: 'CA' },
              { name: 'United States', code: 'US' },
              { name: 'India', code: 'IN' },
              { name: 'United Kingdom', code: 'GB' },
              { name: 'Australia', code: 'AU' },
            ]);
          });
      });
  }, []);

  const selectedCountry = countries.find((c) => c.code === value);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
        disabled={loading}
      >
        <option value="">{loading ? 'Loading countries...' : placeholder}</option>
        {countries.map((country) => (
          <option key={country.code} value={country.code}>
            {country.name} ({country.code})
          </option>
        ))}
      </select>
      {selectedCountry && (
        <p className="mt-1 text-xs text-gray-600">
          Selected: <span className="font-semibold">{selectedCountry.name}</span>
        </p>
      )}
      {error && (
        <div className="mt-2 p-3 bg-red-50 border-2 border-red-500 rounded-lg">
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-red-900 text-sm font-semibold mb-1">Error Loading Countries</p>
              <p className="text-red-800 text-xs">{error}</p>
              <p className="text-red-700 text-xs mt-1 italic">Showing limited country list</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


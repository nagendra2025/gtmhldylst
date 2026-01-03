'use client';

import { useEffect, useState } from 'react';
import { getCountries, type Country } from '@/lib/services/countries-service';

interface MultiCountrySelectProps {
  value: string; // Comma-separated codes
  onChange: (codes: string) => void;
  required?: boolean;
  label?: string;
}

export default function MultiCountrySelect({
  value,
  onChange,
  required = false,
  label = 'Countries',
}: MultiCountrySelectProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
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
        
        // Try to get fallback countries
        getCountries()
          .then((fallback) => {
            setCountries(fallback);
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

  useEffect(() => {
    // Parse comma-separated codes
    if (value) {
      setSelectedCodes(value.split(',').map((c) => c.trim().toUpperCase()).filter(Boolean));
    } else {
      setSelectedCodes([]);
    }
  }, [value]);

  const handleToggle = (code: string) => {
    const newCodes = selectedCodes.includes(code)
      ? selectedCodes.filter((c) => c !== code)
      : [...selectedCodes, code];
    
    setSelectedCodes(newCodes);
    onChange(newCodes.join(','));
  };

  const selectedCountries = countries.filter((c) => selectedCodes.includes(c.code));

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {/* Selected countries display */}
      {selectedCountries.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {selectedCountries.map((country) => (
            <span
              key={country.code}
              className="inline-flex items-center gap-1 px-3 py-1 bg-gray-800 text-white rounded-full text-sm font-medium"
            >
              {country.name}
              <button
                type="button"
                onClick={() => handleToggle(country.code)}
                className="hover:text-red-300"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Search/Select dropdown */}
      <div className="relative">
        <select
          onChange={(e) => {
            if (e.target.value) {
              handleToggle(e.target.value);
              e.target.value = ''; // Reset select
            }
          }}
          required={required && selectedCodes.length === 0}
          className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
          disabled={loading}
        >
          <option value="">{loading ? 'Loading countries...' : 'Select countries to add...'}</option>
          {countries
            .filter((c) => !selectedCodes.includes(c.code))
            .map((country) => (
              <option key={country.code} value={country.code}>
                {country.name} ({country.code})
              </option>
            ))}
        </select>
      </div>
      
      <p className="mt-1 text-xs text-gray-500">
        Select multiple countries. Selected: {selectedCodes.length}
      </p>
      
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


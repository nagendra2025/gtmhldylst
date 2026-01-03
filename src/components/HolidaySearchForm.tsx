'use client';

import { useState } from 'react';
import { fetchHolidays } from '@/app/lib/api';
import CountrySelect from './CountrySelect';

interface HolidaySearchFormProps {
  onResults: (html: string) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string) => void;
}

export default function HolidaySearchForm({ onResults, onLoading, onError }: HolidaySearchFormProps) {
  const [formData, setFormData] = useState({
    cntry: '',
    yyyy: new Date().getFullYear().toString(),
    mm: '',
    dd: '',
    typ: '',
  });

  const holidayTypes = [
    { value: '', label: 'All Types' },
    { value: 'national', label: 'National' },
    { value: 'religious', label: 'Religious' },
    { value: 'observance', label: 'Observance' },
    { value: 'local', label: 'Local' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.cntry.trim()) {
      onError('Country code is required');
      return;
    }

    onLoading(true);
    onError('');

    try {
      const params: {
        cntry: string;
        yyyy?: number;
        mm?: number;
        dd?: number;
        typ?: string;
      } = {
        cntry: formData.cntry.toUpperCase().trim(),
      };

      if (formData.yyyy) params.yyyy = parseInt(formData.yyyy, 10);
      if (formData.mm) params.mm = parseInt(formData.mm, 10);
      if (formData.dd) params.dd = parseInt(formData.dd, 10);
      if (formData.typ) params.typ = formData.typ;

      const html = await fetchHolidays(params);
      onResults(html);
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Failed to fetch holidays');
    } finally {
      onLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <CountrySelect
            value={formData.cntry}
            onChange={(code) => setFormData({ ...formData, cntry: code })}
            required
            label="Country"
            placeholder="Select a country"
          />
        </div>

        <div>
          <label htmlFor="yyyy" className="block text-sm font-medium text-gray-700 mb-1">
            Year
          </label>
          <input
            type="number"
            id="yyyy"
            value={formData.yyyy}
            onChange={(e) => setFormData({ ...formData, yyyy: e.target.value })}
            min="1900"
            max="2100"
            className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
          />
        </div>

        <div>
          <label htmlFor="mm" className="block text-sm font-medium text-gray-700 mb-1">
            Month (Optional)
          </label>
          <select
            id="mm"
            value={formData.mm}
            onChange={(e) => setFormData({ ...formData, mm: e.target.value })}
            className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
          >
            <option value="">Select Month</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
              <option key={month} value={month}>
                {new Date(2000, month - 1).toLocaleString('default', { month: 'long' })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dd" className="block text-sm font-medium text-gray-700 mb-1">
            Day (Optional)
          </label>
          <input
            type="number"
            id="dd"
            value={formData.dd}
            onChange={(e) => setFormData({ ...formData, dd: e.target.value })}
            min="1"
            max="31"
            placeholder="1-31"
            className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
            disabled={!formData.mm}
          />
          <p className="mt-1 text-xs text-gray-500">Requires month to be selected</p>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="typ" className="block text-sm font-medium text-gray-700 mb-1">
            Holiday Type (Optional)
          </label>
          <select
            id="typ"
            value={formData.typ}
            onChange={(e) => setFormData({ ...formData, typ: e.target.value })}
            className="w-full px-4 py-2 border-2 border-gray-800 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium"
          >
            {holidayTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
      >
        Search Holidays
      </button>
    </form>
  );
}


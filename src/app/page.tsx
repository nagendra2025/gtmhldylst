'use client';

import { useState } from 'react';
import HolidaySearchForm from '@/components/HolidaySearchForm';
import TodayHolidaysForm from '@/components/TodayHolidaysForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import HelpModal from '@/components/HelpModal';

export default function Home() {
  const [results, setResults] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'search' | 'today'>('search');

  const handleResults = (html: string) => {
    setResults(html);
    setError('');
  };

  const handleLoading = (isLoading: boolean) => {
    setLoading(isLoading);
    if (isLoading) {
      setError('');
      setResults('');
    }
  };

  const handleError = (errorMsg: string) => {
    setError(errorMsg);
    setResults('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            GetMeHolidaysList
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover holidays around the world. Search by country, date, or see what's happening today!
          </p>
        </header>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => {
                setActiveTab('search');
                setResults('');
                setError('');
              }}
              className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 ${
                activeTab === 'search'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Search Holidays
            </button>
            <button
              onClick={() => {
                setActiveTab('today');
                setResults('');
                setError('');
              }}
              className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 ${
                activeTab === 'today'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Today's Holidays
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {activeTab === 'search' ? 'Search Holidays' : "Today's Holidays"}
              </h2>

              {activeTab === 'search' ? (
                <HolidaySearchForm
                  onResults={handleResults}
                  onLoading={handleLoading}
                  onError={handleError}
                />
              ) : (
                <TodayHolidaysForm
                  onResults={handleResults}
                  onLoading={handleLoading}
                  onError={handleError}
                />
              )}

              {/* Loading Indicator */}
              {loading && (
                <div className="mt-4 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-gray-600">Loading...</span>
                </div>
              )}

              {/* Error Display */}
              {error && (
                <div className="mt-4 p-4 bg-red-50 border-2 border-red-500 rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-red-900 text-sm font-semibold mb-1">Error</p>
                      <p className="text-red-800 text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {results ? (
              <ResultsDisplay html={results} />
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center border border-gray-200">
                <div className="text-gray-400 mb-4">
                  <svg
                    className="mx-auto h-16 w-16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No results yet
                </h3>
                <p className="text-gray-500">
                  Fill out the form and click search to see holiday information
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>
            Powered by{' '}
            <a
              href="https://calendarific.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Calendarific API
            </a>
          </p>
        </footer>
      </div>

      {/* Help Modal */}
      <HelpModal />
    </div>
  );
}

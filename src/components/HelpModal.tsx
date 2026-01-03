'use client';

import { useState } from 'react';

export default function HelpModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 z-50"
        aria-label="Help"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Help
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">How to Use GetMeHolidaysList</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 text-gray-700">
              {/* Search Holidays Section */}
              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    1
                  </span>
                  Search Holidays
                </h3>
                <div className="ml-10 space-y-2">
                  <p className="font-semibold">Required Fields:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>
                      <strong>Country:</strong> Select a country from the dropdown. The system will automatically use the 2-letter country code.
                    </li>
                  </ul>
                  <p className="font-semibold mt-3">Optional Fields:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>
                      <strong>Year:</strong> Defaults to current year if not specified (1900-2100)
                    </li>
                    <li>
                      <strong>Month:</strong> Filter holidays by specific month (1-12)
                    </li>
                    <li>
                      <strong>Day:</strong> Filter holidays by specific day (requires month to be selected)
                    </li>
                    <li>
                      <strong>Holiday Type:</strong> Filter by type:
                      <ul className="list-disc list-inside ml-6 mt-1">
                        <li>All Types - Shows all holidays</li>
                        <li>National - Official national holidays</li>
                        <li>Religious - Religious observances</li>
                        <li>Observance - Cultural observances</li>
                        <li>Local - Regional/local holidays</li>
                      </ul>
                    </li>
                  </ul>
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm">
                      <strong>Example:</strong> Select "India", Year "2024", Type "Religious" to see all religious holidays in India for 2024.
                    </p>
                  </div>
                </div>
              </section>

              {/* Today's Holidays Section */}
              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="bg-green-100 text-green-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    2
                  </span>
                  Today's Holidays
                </h3>
                <div className="ml-10 space-y-2">
                  <p className="font-semibold">How it works:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Select multiple countries from the dropdown</li>
                    <li>Selected countries appear as tags that can be removed</li>
                    <li>Optionally filter by holiday type</li>
                    <li>Shows all holidays happening today in the selected countries</li>
                  </ul>
                  <div className="mt-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm">
                      <strong>Example:</strong> Select "Canada", "India", and "United States" to see what holidays are celebrated today in these countries.
                    </p>
                  </div>
                </div>
              </section>

              {/* Tips Section */}
              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    💡
                  </span>
                  Tips & Notes
                </h3>
                <div className="ml-10 space-y-2">
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>
                      <strong>Country Codes:</strong> The system uses ISO 3166-1 alpha-2 country codes (2 letters). You can view all supported countries by clicking the link in the form.
                    </li>
                    <li>
                      <strong>No Results:</strong> If a specific holiday type returns no results, try selecting "All Types" to see what holidays are available for that country.
                    </li>
                    <li>
                      <strong>Data Source:</strong> Holiday data is provided by Calendarific API and may vary by country.
                    </li>
                    <li>
                      <strong>Date Format:</strong> All dates are displayed in YYYY-MM-DD format (ISO 8601).
                    </li>
                  </ul>
                </div>
              </section>

              {/* Quick Examples */}
              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="bg-yellow-100 text-yellow-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    ⚡
                  </span>
                  Quick Examples
                </h3>
                <div className="ml-10 space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-semibold mb-1">Find all US holidays in 2024:</p>
                    <p className="text-sm">Country: United States, Year: 2024, Type: All Types</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-semibold mb-1">Check what's happening today in multiple countries:</p>
                    <p className="text-sm">Switch to "Today's Holidays" tab, select multiple countries</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-semibold mb-1">Find religious holidays in India:</p>
                    <p className="text-sm">Country: India, Year: 2024, Type: Religious</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 p-4 rounded-b-lg border-t border-gray-200">
              <div className="flex justify-end">
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Got it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


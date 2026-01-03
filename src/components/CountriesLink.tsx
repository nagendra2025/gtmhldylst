'use client';

export default function CountriesLink() {
  const handleViewCountries = () => {
    window.open('/api/countries', '_blank');
  };

  return (
    <button
      onClick={handleViewCountries}
      className="text-blue-600 hover:text-blue-800 underline text-sm font-medium transition-colors"
    >
      View all supported countries →
    </button>
  );
}


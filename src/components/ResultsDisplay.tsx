'use client';

interface ResultsDisplayProps {
  html: string;
}

export default function ResultsDisplay({ html }: ResultsDisplayProps) {
  if (!html) return null;

  return (
    <div className="mt-8 p-6 bg-white rounded-lg shadow-lg border-2 border-gray-800">
      <div 
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
        style={{
          fontFamily: 'Arial, sans-serif',
          color: '#111827', // gray-900 (black)
        }}
      />
      <style jsx global>{`
        .prose table {
          border: 2px solid #111827 !important;
          border-collapse: collapse;
        }
        .prose th {
          background-color: #f3f4f6 !important;
          border: 2px solid #111827 !important;
          color: #111827 !important;
          font-weight: bold;
        }
        .prose td {
          border: 1px solid #111827 !important;
          color: #111827 !important;
        }
        .prose h2 {
          color: #111827 !important;
          font-weight: bold;
        }
        .prose h3 {
          color: #111827 !important;
        }
      `}</style>
    </div>
  );
}


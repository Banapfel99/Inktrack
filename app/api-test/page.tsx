"use client";

import { useEffect, useState } from "react";

export default function APITest() {
  const [apiData, setApiData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.lorcana-api.com/cards/all")
      .then((r) => r.json())
      .then((data) => {
        console.log("Full API Response (first 3 cards):", data.slice(0, 3));
        console.log("First card fields:", Object.keys(data[0]));
        console.log("Image-related fields:", 
          Object.keys(data[0]).filter(k => k.toLowerCase().includes('image'))
        );
        setApiData(data[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8">Loading API test...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">Lorcana API Test</h1>
        
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">First Card Data:</h2>
          <pre className="bg-gray-900 text-green-400 p-4 rounded overflow-auto max-h-96 text-xs">
            {JSON.stringify(apiData, null, 2)}
          </pre>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">All Field Names:</h2>
          <div className="flex flex-wrap gap-2">
            {apiData && Object.keys(apiData).map((key) => (
              <span key={key} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                {key}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Image Fields:</h2>
          <div className="space-y-2">
            {apiData && Object.keys(apiData)
              .filter(k => k.toLowerCase().includes('image'))
              .map((key) => (
                <div key={key} className="bg-yellow-50 p-3 rounded">
                  <strong>{key}:</strong> 
                  <span className="ml-2 text-sm">
                    {typeof apiData[key] === 'object' 
                      ? JSON.stringify(apiData[key]) 
                      : apiData[key]}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {apiData?.image && (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">Image Preview (if available):</h2>
            <img 
              src={apiData.image} 
              alt="Card" 
              className="max-w-xs rounded shadow-lg"
              onError={(e) => {
                console.log("Image failed to load:", apiData.image);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

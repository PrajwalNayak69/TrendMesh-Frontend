'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

// Separate component for content that uses useSearchParams
function ExploreContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          
          {query && (
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
              Exploring: <span className="text-blue-600 dark:text-blue-400">{query}</span>
            </h1>
          )}
          
          {!query && (
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
              Semantic Mesh Explorer
            </h1>
          )}
        </div>

        {/* Interactive Mesh Placeholder */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Interactive Semantic Mesh
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {query 
                ? `Visualizing connections and relationships for "${query}"`
                : "Enter a search term to explore the semantic mesh"
              }
            </p>
          </div>

          {/* Placeholder visualization area */}
          <div className="relative h-96 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-500 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                Interactive mesh visualization will appear here
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Connect to backend API for real semantic data
              </p>
            </div>
          </div>

          {/* Mock controls */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Zoom In
            </button>
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
              Filter Nodes
            </button>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              Export View
            </button>
            <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors">
              Reset
            </button>
          </div>
        </div>

        {/* Placeholder for search results or related topics */}
        {query && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Related Concepts
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                `${query} applications`,
                `${query} research`,
                `${query} trends`,
                `${query} technology`,
                `${query} innovation`,
                `${query} future`,
                `${query} impact`,
                `${query} solutions`
              ].map((concept, index) => (
                <div 
                  key={index}
                  className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                >
                  {concept}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Main component with Suspense wrapper
export default function ExplorePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    }>
      <ExploreContent />
    </Suspense>
  );
}

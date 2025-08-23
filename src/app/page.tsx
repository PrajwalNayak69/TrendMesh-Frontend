'use client';

import SearchBar from '../../components/SearchBar';
import HotTopics from '../../components/HotTopics';
import RecommendedTiles from '../../components/RecommendedTiles';
import { mockHotTopics, mockRecommendedTiles } from '../../data/mockData';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="relative pt-16 pb-8 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
            Semantic Explorer
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Navigate the interconnected web of knowledge and discover insights 
            through intelligent semantic search
          </p>
          
          {/* SearchBar Component */}
          <SearchBar />
        </div>
      </div>

      {/* Hot Topics Section */}
      <HotTopics topics={mockHotTopics} />

      {/* Recommended Tiles Section */}
      <RecommendedTiles tiles={mockRecommendedTiles} />

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400">
          <p>&copy; 2025 Semantic Explorer. Discover knowledge through connections.</p>
        </div>
      </footer>
    </div>
  );
}
'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { RecommendedTile } from '../types';

interface RecommendedTilesProps {
  tiles: RecommendedTile[];
}

export default function RecommendedTiles({ tiles }: RecommendedTilesProps) {
  const router = useRouter();

  const handleTileClick = (tile: RecommendedTile) => {
    router.push(`/explore?q=${encodeURIComponent(tile.query)}`);
  };

  const getCategoryColor = (category: string): string => {
    const colorMap: { [key: string]: string } = {
      'Health': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Energy': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'VR/AR': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      'Transport': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Biotech': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
      'Security': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Environment': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300',
      'Neuroscience': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
      'Agriculture': 'bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300'
    };
    return colorMap[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <motion.section
      className="w-full py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
          💡 Recommended for You
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiles.map((tile, index) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => handleTileClick(tile)}
              className="group cursor-pointer"
            >
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-full">
                {/* Header with category badge */}
                <div className="flex items-start justify-between mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(tile.category)}`}>
                    {tile.category}
                  </span>
                  <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {tile.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                  {tile.description}
                </p>

                {/* Source */}
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-3 h-3 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {tile.source}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

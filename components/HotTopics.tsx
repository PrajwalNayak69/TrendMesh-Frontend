'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { HotTopic } from '../types';

interface HotTopicsProps {
  topics: HotTopic[];
}

// Icon component for different categories
const CategoryIcon = ({ category }: { category: string }) => {
  const icons: Record<string, string> = {
    'Technology': '🤖',
    'Environment': '🌱',
    'Science': '⚛️',
    'Lifestyle': '🏠',
    'Finance': '₿',
    'Space': '🚀',
    'Health': '🏥',
    'Energy': '⚡',
    'VR/AR': '🥽',
    'Transport': '🚗',
    'Biotech': '🧬',
    'Security': '🔒',
    'Neuroscience': '🧠',
    'Agriculture': '🌾'
  };

  const colors: Record<string, string> = {
    'Technology': 'bg-indigo-500',
    'Environment': 'bg-green-500',
    'Science': 'bg-purple-500',
    'Lifestyle': 'bg-amber-500',
    'Finance': 'bg-red-500',
    'Space': 'bg-cyan-500',
    'Health': 'bg-pink-500',
    'Energy': 'bg-yellow-500',
    'VR/AR': 'bg-violet-500',
    'Transport': 'bg-blue-500',
    'Biotech': 'bg-teal-500',
    'Security': 'bg-gray-600',
    'Neuroscience': 'bg-rose-500',
    'Agriculture': 'bg-lime-500'
  };

  return (
    <div className={`w-12 h-12 ${colors[category] || 'bg-gray-500'} rounded-lg flex items-center justify-center`}>
      <span className="text-xl">{icons[category] || '📊'}</span>
    </div>
  );
};

export default function HotTopics({ topics }: HotTopicsProps) {
  const router = useRouter();

  const handleTopicClick = (topic: HotTopic) => {
    router.push(`/explore?q=${encodeURIComponent(topic.title)}`);
  };

  const getMomentumIntensity = (momentum: number) => {
    if (momentum >= 80) return 'animate-pulse';
    if (momentum >= 60) return 'momentum-pulse';
    return '';
  };

  return (
    <motion.section
      className="w-full py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
          🔥 Hot Topics
        </h2>
        
        <div className="relative overflow-x-auto">
          <div className="flex gap-4 pb-4">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 min-w-[200px] max-w-[250px]"
              >
                <div
                  onClick={() => handleTopicClick(topic)}
                  className="relative p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl cursor-pointer transition-all duration-300 group hover:scale-105"
                >
                  {/* Momentum pulse indicator */}
                  <div className="absolute -top-1 -right-1">
                    <div
                      className={`w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-orange-500 ${getMomentumIntensity(topic.momentum)}`}
                      title={`Momentum: ${topic.momentum}%`}
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <CategoryIcon category={topic.category} />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {topic.category}
                      </p>
                    </div>
                  </div>

                  {/* Momentum bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                      <span>Momentum</span>
                      <span>{topic.momentum}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <motion.div
                        className="h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${topic.momentum}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll indicator for mobile */}
        <div className="flex justify-center mt-2 md:hidden">
          <div className="text-xs text-gray-400">← Scroll to see more →</div>
        </div>
      </div>
    </motion.section>
  );
}

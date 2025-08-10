'use client'

import { useState } from 'react'
import TrendCard from '../../components/TrendCard'

type Trend = {
  id: string | number;
  name?: string;
  title?: string;
  tldr?: string;
  text?: string;
  source?: string;
  timestamp?: string | number | Date;
};

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [trends, setTrends] = useState<Trend[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`http://localhost:8000/search/search?query=${encodeURIComponent(query)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      })
      const data = await res.json()
      setTrends(data.results)
    } catch (err) {
      setError('Failed to fetch trends. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100 px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">TrendMesh Explorer</h1>
        <div className="flex flex-col sm:flex-row items-center gap-2 mb-10">
          <input
            className="flex-grow p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg placeholder-gray-400 transition"
            placeholder="Search a topic…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearch() }}
            autoFocus
          />
          <button
            className="mt-2 sm:mt-0 sm:ml-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg transition disabled:opacity-50"
            onClick={handleSearch}
            disabled={loading || !query.trim()}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {error && <div className="mb-4 text-red-400 text-center">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.length === 0 && !loading && (
            <div className="col-span-full text-center text-gray-400 text-lg">No trends to display. Try searching for something!</div>
          )}
          {trends.map((trend) => (
            <TrendCard key={trend.id} trend={trend} />
          ))}
        </div>
      </div>
    </div>
  )
}
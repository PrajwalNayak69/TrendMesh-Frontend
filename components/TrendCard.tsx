
import Link from 'next/link'

type Trend = {
  id: string | number;
  name?: string;
  title?: string;
  tldr?: string;
  text?: string;
  source?: string;
  timestamp?: string | number | Date;
};

interface TrendCardProps {
  trend: Trend;
}

export default function TrendCard({ trend }: TrendCardProps) {
  return (
    <Link href={`/trend/${trend.id}`} className="block bg-white p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{trend.name || trend.title}</h2>
      <p className="text-sm text-gray-600 mt-2">{trend.tldr || trend.text?.slice(0, 100)}</p>
      <div className="text-xs text-gray-400 mt-2">
  {trend.source} — {trend.timestamp ? new Date(trend.timestamp).toLocaleString() : 'Unknown date'}
      </div>
    </Link>
  )
}
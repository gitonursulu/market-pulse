import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, ArrowUpRight, Minus } from 'lucide-react'

export default function CurrencyCard({ 
  code, 
  rate, 
  name, 
  flag, 
  symbol, 
  change, 
  baseCurrency 
}) {
  const isPositive = change > 0
  const isNegative = change < 0
  const isNeutral = change === 0

  const formatRate = (rate) => {
    if (!rate) return '--'
    if (rate >= 1000) return rate.toFixed(2)
    if (rate >= 100) return rate.toFixed(3)
    if (rate >= 1) return rate.toFixed(4)
    return rate.toFixed(6)
  }

  return (
    <Link
      to={`/currency/${baseCurrency}-${code}`}
      className="group glass-card-hover p-5 block"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-dark-800/50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
            {flag || '🏳️'}
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
              {code}
            </h3>
            <p className="text-xs text-dark-400 truncate max-w-[120px]">
              {name || code}
            </p>
          </div>
        </div>
        
        <ArrowUpRight className="w-4 h-4 text-dark-600 group-hover:text-primary-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>

      {/* Rate */}
      <div className="mb-3">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-white">
            {formatRate(rate)}
          </span>
          <span className="text-xs text-dark-500">{baseCurrency}</span>
        </div>
      </div>

      {/* Change */}
      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-medium ${
          isPositive 
            ? 'bg-emerald-500/10 text-emerald-400' 
            : isNegative 
              ? 'bg-red-500/10 text-red-400'
              : 'bg-dark-800 text-dark-400'
        }`}>
          {isPositive && <TrendingUp className="w-3.5 h-3.5" />}
          {isNegative && <TrendingDown className="w-3.5 h-3.5" />}
          {isNeutral && <Minus className="w-3.5 h-3.5" />}
          <span>
            {isPositive && '+'}
            {change.toFixed(2)}%
          </span>
        </div>
        
        <span className="text-xs text-dark-500">24h</span>
      </div>

      {/* Mini Sparkline Placeholder */}
      <div className="mt-4 pt-4 border-t border-dark-800/50">
        <div className="flex items-center justify-between text-xs text-dark-500">
          <span>1 {code} = {symbol || ''}{(1/rate).toFixed(4)} {baseCurrency}</span>
        </div>
      </div>
    </Link>
  )
}

import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  RefreshCw,
  Download,
  Share2,
  AlertCircle
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'
import { useTimeSeries, useCurrencyInfo } from '../hooks/useCurrencyData'

const TIME_PERIODS = [
  { label: '7G', days: 7 },
  { label: '1A', days: 30 },
  { label: '3A', days: 90 },
  { label: '6A', days: 180 },
  { label: '1Y', days: 365 },
]

export default function CurrencyDetail() {
  const { pair } = useParams()
  const [base, target] = pair.split('-')
  const [selectedPeriod, setSelectedPeriod] = useState(30)

  const { data, loading, error, stats } = useTimeSeries(base, target, selectedPeriod)
  const baseInfo = useCurrencyInfo(base)
  const targetInfo = useCurrencyInfo(target)

  const isPositive = stats.change > 0
  const isNegative = stats.change < 0

  const currentRate = data.length > 0 ? data[data.length - 1].rate : 0

  // Calculate additional stats
  const additionalStats = useMemo(() => {
    if (data.length === 0) return null

    const rates = data.map(d => d.rate)
    const volatility = Math.sqrt(
      rates.reduce((sum, rate, i, arr) => {
        if (i === 0) return sum
        const change = (rate - arr[i - 1]) / arr[i - 1]
        return sum + change * change
      }, 0) / (rates.length - 1)
    ) * 100

    return {
      volatility: volatility.toFixed(2),
      high52w: Math.max(...rates).toFixed(6),
      low52w: Math.min(...rates).toFixed(6),
      avgRate: (rates.reduce((a, b) => a + b, 0) / rates.length).toFixed(6)
    }
  }, [data])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-red-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Veri Yüklenemedi</h2>
        <p className="text-dark-400 text-center max-w-md">
          {pair} için veriler yüklenirken bir hata oluştu.
        </p>
        <Link to="/" className="btn-primary flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Dashboard'a Dön
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start gap-4">
          <Link
            to="/"
            className="p-2 bg-dark-800/50 hover:bg-dark-700/50 rounded-lg text-dark-400 hover:text-white transition-all mt-1"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center">
                <span className="text-3xl">{baseInfo.flag}</span>
                <span className="text-dark-500 mx-2">/</span>
                <span className="text-3xl">{targetInfo.flag}</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">
                {base}/{target}
              </h1>
            </div>
            <p className="text-dark-400">
              {baseInfo.name} / {targetInfo.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Paylaş</span>
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">İndir</span>
          </button>
        </div>
      </div>

      {/* Price Card */}
      <div className="glass-card p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-dark-400 text-sm mb-2">Güncel Kur</p>
            <div className="flex items-baseline gap-4">
              <span className="text-4xl lg:text-5xl font-bold font-mono text-white">
                {currentRate ? currentRate.toFixed(6) : '--'}
              </span>
              <span className="text-lg text-dark-500">{target}</span>
            </div>
            <p className="text-dark-500 text-sm mt-2">
              1 {base} = {currentRate ? currentRate.toFixed(6) : '--'} {target}
            </p>
          </div>

          <div className={`flex items-center gap-4 px-6 py-4 rounded-xl ${
            isPositive 
              ? 'bg-emerald-500/10 border border-emerald-500/20' 
              : isNegative
                ? 'bg-red-500/10 border border-red-500/20'
                : 'bg-dark-800 border border-dark-700'
          }`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isPositive ? 'bg-emerald-500/20' : isNegative ? 'bg-red-500/20' : 'bg-dark-700'
            }`}>
              {isPositive && <ArrowUpRight className="w-6 h-6 text-emerald-400" />}
              {isNegative && <ArrowDownRight className="w-6 h-6 text-red-400" />}
              {!isPositive && !isNegative && <Minus className="w-6 h-6 text-dark-400" />}
            </div>
            <div>
              <p className={`text-2xl font-bold ${
                isPositive ? 'text-emerald-400' : isNegative ? 'text-red-400' : 'text-dark-400'
              }`}>
                {isPositive && '+'}{stats.change.toFixed(2)}%
              </p>
              <p className="text-sm text-dark-400">Son {selectedPeriod} Gün</p>
            </div>
          </div>
        </div>
      </div>

      {/* Period Selector & Chart */}
      <div className="glass-card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-dark-800/50">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary-400" />
            Fiyat Grafiği
          </h2>
          
          <div className="flex items-center gap-1 bg-dark-800/50 rounded-lg p-1">
            {TIME_PERIODS.map((period) => (
              <button
                key={period.days}
                onClick={() => setSelectedPeriod(period.days)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  selectedPeriod === period.days
                    ? 'bg-primary-600 text-white'
                    : 'text-dark-400 hover:text-white'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 lg:p-6">
          {loading ? (
            <div className="h-[400px] flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-primary-400 animate-spin" />
            </div>
          ) : (
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isPositive ? '#10b981' : '#ef4444'} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={isPositive ? '#10b981' : '#ef4444'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis 
                    dataKey="displayDate" 
                    stroke="#4b5563" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#4b5563" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => value.toFixed(4)}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip content={<CustomTooltip base={base} target={target} />} />
                  <ReferenceLine y={stats.avg} stroke="#6366f1" strokeDasharray="5 5" />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke={isPositive ? '#10b981' : '#ef4444'}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRate)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBox
          label="Dönem Yüksek"
          value={stats.max.toFixed(6)}
          icon={TrendingUp}
          color="emerald"
        />
        <StatBox
          label="Dönem Düşük"
          value={stats.min.toFixed(6)}
          icon={TrendingDown}
          color="red"
        />
        <StatBox
          label="Ortalama Kur"
          value={stats.avg.toFixed(6)}
          icon={BarChart3}
          color="primary"
        />
        <StatBox
          label="Volatilite"
          value={additionalStats ? `${additionalStats.volatility}%` : '--'}
          icon={AlertCircle}
          color="amber"
        />
      </div>

      {/* Historical Data Table */}
      <div className="glass-card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-dark-800/50">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-400" />
            Geçmiş Veriler
          </h2>
          <span className="text-sm text-dark-400">Son {data.length} gün</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-800/50">
                <th className="text-left text-sm font-medium text-dark-400 px-4 py-3">Tarih</th>
                <th className="text-right text-sm font-medium text-dark-400 px-4 py-3">Kur</th>
                <th className="text-right text-sm font-medium text-dark-400 px-4 py-3">Değişim</th>
              </tr>
            </thead>
            <tbody>
              {[...data].reverse().slice(0, 30).map((item, index, arr) => {
                const prevItem = arr[index + 1]
                const change = prevItem 
                  ? ((item.rate - prevItem.rate) / prevItem.rate) * 100 
                  : 0
                const isUp = change > 0
                const isDown = change < 0

                return (
                  <tr 
                    key={item.date} 
                    className="border-b border-dark-800/30 hover:bg-dark-800/20 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm text-white">
                        {new Date(item.date).toLocaleDateString('tr-TR', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    </td>
                    <td className="text-right px-4 py-3">
                      <span className="text-sm font-mono text-white">{item.rate.toFixed(6)}</span>
                    </td>
                    <td className="text-right px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                        isUp ? 'text-emerald-400' : isDown ? 'text-red-400' : 'text-dark-400'
                      }`}>
                        {isUp && <TrendingUp className="w-3 h-3" />}
                        {isDown && <TrendingDown className="w-3 h-3" />}
                        {isUp && '+'}{change.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label, base, target }) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="glass-card p-3 shadow-xl border border-dark-700/50">
      <p className="text-xs text-dark-400 mb-1">{label}</p>
      <p className="text-lg font-bold font-mono text-white">
        {payload[0].value.toFixed(6)}
      </p>
      <p className="text-xs text-dark-500">
        1 {base} = {payload[0].value.toFixed(6)} {target}
      </p>
    </div>
  )
}

function StatBox({ label, value, icon: Icon, color }) {
  const colors = {
    primary: 'text-primary-400 bg-primary-500/10 border-primary-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  }

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors[color]} border`}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-sm text-dark-400">{label}</span>
      </div>
      <p className="text-xl font-bold font-mono text-white">{value}</p>
    </div>
  )
}

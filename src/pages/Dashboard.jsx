import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Search,
  ArrowUpRight,
  Clock,
  Zap,
  Globe,
  BarChart3,
  ArrowRight
} from 'lucide-react'
import { useLatestRates, useFilteredCurrencies } from '../hooks/useCurrencyData'
import { CURRENCIES } from '../services/api'
import CurrencyCard from '../components/CurrencyCard'
import StatsCard from '../components/StatsCard'

export default function Dashboard() {
  const [baseCurrency, setBaseCurrency] = useState('EUR')
  const [searchTerm, setSearchTerm] = useState('')
  const { rates, dailyChanges, loading, error, lastUpdate, refetch } = useLatestRates(baseCurrency)
  const filteredCurrencies = useFilteredCurrencies(rates, searchTerm)

  // Calculate market statistics
  const positiveChanges = Object.values(dailyChanges).filter(c => c > 0).length
  const negativeChanges = Object.values(dailyChanges).filter(c => c < 0).length
  const avgChange = Object.values(dailyChanges).length > 0 
    ? (Object.values(dailyChanges).reduce((a, b) => a + b, 0) / Object.values(dailyChanges).length).toFixed(2)
    : '0.00'

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center">
          <Zap className="w-8 h-8 text-red-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Bağlantı Hatası</h2>
        <p className="text-dark-400 text-center max-w-md">
          Piyasa verilerine ulaşılamadı. Lütfen internet bağlantınızı kontrol edin.
        </p>
        <button onClick={refetch} className="btn-primary flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Tekrar Dene
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-900 via-dark-900 to-primary-950/30 border border-dark-800/50 p-8 lg:p-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCAxOGMtMy4zMTQgMC02LTIuNjg2LTYtNnMyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNnoiIGZpbGw9IiMxZTFkNGIiIGZpbGwtb3BhY2l0eT0iMC4yIi8+PC9nPjwvc3ZnPg==')] opacity-30" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary-400 text-sm font-medium mb-3">
              <Globe className="w-4 h-4" />
              <span>Küresel Döviz Piyasaları</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
              Anlık Piyasa Verileri
            </h1>
            <p className="text-dark-300 max-w-xl">
              Dünyanın önde gelen para birimlerini canlı olarak takip edin, 
              geçmiş verileri analiz edin ve piyasa trendlerini keşfedin.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Base Currency Selector */}
            <div className="relative">
              <label className="block text-xs text-dark-400 mb-2 uppercase tracking-wider">Baz Döviz</label>
              <select
                value={baseCurrency}
                onChange={(e) => setBaseCurrency(e.target.value)}
                className="w-full sm:w-48 px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white font-medium appearance-none cursor-pointer focus:outline-none focus:border-primary-500 transition-colors"
              >
                {Object.entries(CURRENCIES).map(([code, info]) => (
                  <option key={code} value={code}>
                    {info.flag} {code} - {info.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Last Update */}
            <div className="flex items-end">
              <div className="px-4 py-3 bg-dark-800/30 border border-dark-700/30 rounded-xl">
                <div className="flex items-center gap-2 text-dark-400 text-xs mb-1">
                  <Clock className="w-3 h-3" />
                  <span>Son Güncelleme</span>
                </div>
                <p className="text-white font-mono text-sm">
                  {lastUpdate ? lastUpdate.toLocaleTimeString('tr-TR') : '--:--:--'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Toplam Döviz"
          value={Object.keys(rates).length}
          subtitle="Aktif para birimi"
          icon={Globe}
          color="primary"
        />
        <StatsCard
          title="Yükselenler"
          value={positiveChanges}
          subtitle="Bugün değer kazanan"
          icon={TrendingUp}
          color="emerald"
        />
        <StatsCard
          title="Düşenler"
          value={negativeChanges}
          subtitle="Bugün değer kaybeden"
          icon={TrendingDown}
          color="red"
        />
        <StatsCard
          title="Ortalama Değişim"
          value={`${avgChange}%`}
          subtitle="Günlük ortalama"
          icon={BarChart3}
          color="amber"
        />
      </section>

      {/* Search & Filter */}
      <section className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input
            type="text"
            placeholder="Döviz ara (kod veya isim)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-900/50 border border-dark-800 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-300 hover:text-white hover:bg-dark-700/50 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Yenile</span>
          </button>
          
          <Link
            to="/markets"
            className="flex items-center gap-2 px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-all"
          >
            <span>Tüm Piyasalar</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Currency Grid */}
      <section>
        {loading && Object.keys(rates).length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-dark-800 rounded-xl" />
                  <div className="flex-1">
                    <div className="h-4 bg-dark-800 rounded w-16 mb-2" />
                    <div className="h-3 bg-dark-800 rounded w-24" />
                  </div>
                </div>
                <div className="h-8 bg-dark-800 rounded w-32 mb-2" />
                <div className="h-4 bg-dark-800 rounded w-20" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {(searchTerm ? filteredCurrencies : Object.entries(rates).map(([code, rate]) => ({
              code,
              rate,
              ...CURRENCIES[code]
            }))).map((currency) => (
              <CurrencyCard
                key={currency.code}
                code={currency.code}
                rate={currency.rate}
                name={currency.name}
                flag={currency.flag}
                symbol={currency.symbol}
                change={dailyChanges[currency.code] || 0}
                baseCurrency={baseCurrency}
              />
            ))}
          </div>
        )}

        {searchTerm && filteredCurrencies.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Sonuç Bulunamadı</h3>
            <p className="text-dark-400">"{searchTerm}" ile eşleşen döviz bulunamadı.</p>
          </div>
        )}
      </section>
    </div>
  )
}

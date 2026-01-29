import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  Filter,
  RefreshCw,
  Globe,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Minus
} from 'lucide-react'
import { useLatestRates, useFilteredCurrencies } from '../hooks/useCurrencyData'
import { CURRENCIES } from '../services/api'

export default function Markets() {
  const [baseCurrency, setBaseCurrency] = useState('EUR')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'code', direction: 'asc' })
  const [filterType, setFilterType] = useState('all') // all, positive, negative

  const { rates, dailyChanges, loading, lastUpdate, refetch } = useLatestRates(baseCurrency)

  // Transform rates to array with all info
  const currencyList = useMemo(() => {
    return Object.entries(rates).map(([code, rate]) => ({
      code,
      rate,
      change: dailyChanges[code] || 0,
      ...CURRENCIES[code]
    }))
  }, [rates, dailyChanges])

  // Filter currencies
  const filteredList = useMemo(() => {
    let filtered = [...currencyList]

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(c =>
        c.code.toLowerCase().includes(term) ||
        (c.name && c.name.toLowerCase().includes(term))
      )
    }

    // Type filter
    if (filterType === 'positive') {
      filtered = filtered.filter(c => c.change > 0)
    } else if (filterType === 'negative') {
      filtered = filtered.filter(c => c.change < 0)
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0
      switch (sortConfig.key) {
        case 'code':
          comparison = a.code.localeCompare(b.code)
          break
        case 'name':
          comparison = (a.name || a.code).localeCompare(b.name || b.code)
          break
        case 'rate':
          comparison = a.rate - b.rate
          break
        case 'change':
          comparison = a.change - b.change
          break
        default:
          comparison = 0
      }
      return sortConfig.direction === 'asc' ? comparison : -comparison
    })

    return filtered
  }, [currencyList, searchTerm, filterType, sortConfig])

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) {
      return <ArrowUpDown className="w-4 h-4 text-dark-600" />
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary-400" />
      : <ChevronDown className="w-4 h-4 text-primary-400" />
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Piyasalar</h1>
          <p className="text-dark-400">
            Tüm döviz kurlarını detaylı olarak inceleyin ve karşılaştırın.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={baseCurrency}
              onChange={(e) => setBaseCurrency(e.target.value)}
              className="pl-4 pr-10 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-white font-medium appearance-none cursor-pointer focus:outline-none focus:border-primary-500 transition-colors"
            >
              {Object.entries(CURRENCIES).map(([code, info]) => (
                <option key={code} value={code}>
                  {info.flag} {code}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={refetch}
            disabled={loading}
            className="p-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
            <input
              type="text"
              placeholder="Döviz ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-all"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-dark-400 mr-2">
              <Filter className="w-4 h-4 inline mr-1" />
              Filtre:
            </span>
            {[
              { value: 'all', label: 'Tümü', count: currencyList.length },
              { value: 'positive', label: 'Yükselenler', count: currencyList.filter(c => c.change > 0).length },
              { value: 'negative', label: 'Düşenler', count: currencyList.filter(c => c.change < 0).length },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterType(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterType === filter.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-800/50 text-dark-400 hover:text-white border border-dark-700/50'
                }`}
              >
                {filter.label}
                <span className="ml-1 text-xs opacity-70">({filter.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-800/50 bg-dark-900/50">
                <th className="text-left px-4 py-4">
                  <button
                    onClick={() => handleSort('code')}
                    className="flex items-center gap-2 text-sm font-medium text-dark-400 hover:text-white transition-colors"
                  >
                    Döviz
                    <SortIcon column="code" />
                  </button>
                </th>
                <th className="text-left px-4 py-4 hidden md:table-cell">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-2 text-sm font-medium text-dark-400 hover:text-white transition-colors"
                  >
                    İsim
                    <SortIcon column="name" />
                  </button>
                </th>
                <th className="text-right px-4 py-4">
                  <button
                    onClick={() => handleSort('rate')}
                    className="flex items-center gap-2 text-sm font-medium text-dark-400 hover:text-white transition-colors ml-auto"
                  >
                    Kur
                    <SortIcon column="rate" />
                  </button>
                </th>
                <th className="text-right px-4 py-4">
                  <button
                    onClick={() => handleSort('change')}
                    className="flex items-center gap-2 text-sm font-medium text-dark-400 hover:text-white transition-colors ml-auto"
                  >
                    24s Değişim
                    <SortIcon column="change" />
                  </button>
                </th>
                <th className="text-right px-4 py-4 hidden lg:table-cell">
                  <span className="text-sm font-medium text-dark-400">Ters Kur</span>
                </th>
                <th className="text-center px-4 py-4 w-20">
                  <span className="text-sm font-medium text-dark-400">Detay</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading && filteredList.length === 0 ? (
                [...Array(10)].map((_, i) => (
                  <tr key={i} className="border-b border-dark-800/30 animate-pulse">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-dark-800 rounded-lg" />
                        <div className="h-4 bg-dark-800 rounded w-12" />
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="h-4 bg-dark-800 rounded w-24" />
                    </td>
                    <td className="px-4 py-4">
                      <div className="h-4 bg-dark-800 rounded w-20 ml-auto" />
                    </td>
                    <td className="px-4 py-4">
                      <div className="h-4 bg-dark-800 rounded w-16 ml-auto" />
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="h-4 bg-dark-800 rounded w-20 ml-auto" />
                    </td>
                    <td className="px-4 py-4">
                      <div className="h-8 bg-dark-800 rounded w-8 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : (
                filteredList.map((currency) => {
                  const isPositive = currency.change > 0
                  const isNegative = currency.change < 0

                  return (
                    <tr
                      key={currency.code}
                      className="border-b border-dark-800/30 hover:bg-dark-800/20 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-dark-800/50 rounded-lg flex items-center justify-center text-xl">
                            {currency.flag || '🏳️'}
                          </div>
                          <span className="font-semibold text-white">{currency.code}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span className="text-dark-300">{currency.name || currency.code}</span>
                      </td>
                      <td className="text-right px-4 py-4">
                        <span className="font-mono text-white">
                          {currency.rate >= 1000 
                            ? currency.rate.toFixed(2) 
                            : currency.rate >= 1 
                              ? currency.rate.toFixed(4) 
                              : currency.rate.toFixed(6)}
                        </span>
                      </td>
                      <td className="text-right px-4 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium ${
                          isPositive 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : isNegative 
                              ? 'bg-red-500/10 text-red-400'
                              : 'bg-dark-800 text-dark-400'
                        }`}>
                          {isPositive && <TrendingUp className="w-3.5 h-3.5" />}
                          {isNegative && <TrendingDown className="w-3.5 h-3.5" />}
                          {!isPositive && !isNegative && <Minus className="w-3.5 h-3.5" />}
                          {isPositive && '+'}{currency.change.toFixed(2)}%
                        </span>
                      </td>
                      <td className="text-right px-4 py-4 hidden lg:table-cell">
                        <span className="font-mono text-dark-400 text-sm">
                          {(1 / currency.rate).toFixed(6)}
                        </span>
                      </td>
                      <td className="text-center px-4 py-4">
                        <Link
                          to={`/currency/${baseCurrency}-${currency.code}`}
                          className="inline-flex items-center justify-center w-8 h-8 bg-dark-800/50 hover:bg-primary-600 text-dark-400 hover:text-white rounded-lg transition-all"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-dark-800/50 bg-dark-900/30">
          <span className="text-sm text-dark-400">
            {filteredList.length} döviz gösteriliyor
          </span>
          <span className="text-sm text-dark-500">
            Son güncelleme: {lastUpdate ? lastUpdate.toLocaleTimeString('tr-TR') : '--:--:--'}
          </span>
        </div>
      </div>

      {/* No Results */}
      {!loading && filteredList.length === 0 && (
        <div className="text-center py-12">
          <Globe className="w-16 h-16 text-dark-700 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">Sonuç Bulunamadı</h3>
          <p className="text-dark-400 mb-4">
            Arama kriterlerinize uygun döviz bulunamadı.
          </p>
          <button
            onClick={() => {
              setSearchTerm('')
              setFilterType('all')
            }}
            className="btn-secondary"
          >
            Filtreleri Temizle
          </button>
        </div>
      )}
    </div>
  )
}

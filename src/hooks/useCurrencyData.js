import { useState, useEffect, useCallback, useRef } from 'react'
import { 
  getLatestRates, 
  getHistoricalRates,
  getTimeSeries, 
  getDateDaysAgo, 
  formatDateForAPI,
  calculateChange,
  simulateRateUpdate,
  CURRENCIES 
} from '../services/api'

// Hook for fetching latest rates with real-time simulation
export function useLatestRates(base = 'EUR', refreshInterval = 5000) {
  const [rates, setRates] = useState({})
  const [previousRates, setPreviousRates] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)
  const baseRatesRef = useRef({})

  const fetchRates = useCallback(async () => {
    try {
      const data = await getLatestRates(base)
      baseRatesRef.current = data.rates
      setRates(data.rates)
      setLastUpdate(new Date())
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [base])

  // Initial fetch
  useEffect(() => {
    fetchRates()
  }, [fetchRates])

  // Simulate real-time updates
  useEffect(() => {
    if (Object.keys(baseRatesRef.current).length === 0) return

    const interval = setInterval(() => {
      setPreviousRates({ ...rates })
      
      const updatedRates = {}
      Object.entries(baseRatesRef.current).forEach(([currency, rate]) => {
        updatedRates[currency] = simulateRateUpdate(rate)
      })
      
      setRates(updatedRates)
      setLastUpdate(new Date())
    }, refreshInterval)

    return () => clearInterval(interval)
  }, [rates, refreshInterval])

  // Fetch yesterday's rates for comparison
  const [dailyChanges, setDailyChanges] = useState({})
  
  useEffect(() => {
    async function fetchYesterdayRates() {
      try {
        const yesterday = getDateDaysAgo(1)
        const data = await getHistoricalRates(yesterday, base)
        
        const changes = {}
        Object.entries(rates).forEach(([currency, currentRate]) => {
          const previousRate = data.rates[currency]
          changes[currency] = calculateChange(currentRate, previousRate)
        })
        setDailyChanges(changes)
      } catch (err) {
        console.error('Failed to fetch historical data:', err)
      }
    }

    if (Object.keys(rates).length > 0) {
      fetchYesterdayRates()
    }
  }, [base]) // Only fetch once when base changes

  return { 
    rates, 
    previousRates, 
    dailyChanges, 
    loading, 
    error, 
    lastUpdate, 
    refetch: fetchRates 
  }
}

// Hook for fetching time series data for charts
export function useTimeSeries(base, target, days = 30) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({ min: 0, max: 0, avg: 0, change: 0 })

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const endDate = formatDateForAPI(new Date())
        const startDate = getDateDaysAgo(days)
        
        const result = await getTimeSeries(startDate, endDate, base, target)
        
        // Transform data for charts
        const chartData = Object.entries(result.rates).map(([date, rates]) => ({
          date,
          rate: rates[target],
          displayDate: new Date(date).toLocaleDateString('tr-TR', { 
            day: 'numeric', 
            month: 'short' 
          })
        }))

        // Calculate statistics
        const rateValues = chartData.map(d => d.rate)
        const min = Math.min(...rateValues)
        const max = Math.max(...rateValues)
        const avg = rateValues.reduce((a, b) => a + b, 0) / rateValues.length
        const change = calculateChange(
          rateValues[rateValues.length - 1], 
          rateValues[0]
        )

        setData(chartData)
        setStats({ min, max, avg, change })
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (base && target) {
      fetchData()
    }
  }, [base, target, days])

  return { data, loading, error, stats }
}

// Hook for currency metadata
export function useCurrencyInfo(code) {
  return CURRENCIES[code] || { name: code, flag: '🏳️', symbol: code }
}

// Hook for search/filter currencies
export function useFilteredCurrencies(rates, searchTerm) {
  const [filtered, setFiltered] = useState([])

  useEffect(() => {
    if (!rates || Object.keys(rates).length === 0) {
      setFiltered([])
      return
    }

    const term = searchTerm.toLowerCase()
    const result = Object.entries(rates)
      .filter(([code]) => {
        const info = CURRENCIES[code]
        if (!info) return code.toLowerCase().includes(term)
        return (
          code.toLowerCase().includes(term) ||
          info.name.toLowerCase().includes(term)
        )
      })
      .map(([code, rate]) => ({
        code,
        rate,
        ...CURRENCIES[code]
      }))

    setFiltered(result)
  }, [rates, searchTerm])

  return filtered
}

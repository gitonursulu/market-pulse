// Frankfurter API - Free exchange rate API based on ECB data
const BASE_URL = 'https://api.frankfurter.app'

// Available currencies with metadata
export const CURRENCIES = {
  USD: { name: 'ABD Doları', flag: '🇺🇸', symbol: '$' },
  EUR: { name: 'Euro', flag: '🇪🇺', symbol: '€' },
  GBP: { name: 'İngiliz Sterlini', flag: '🇬🇧', symbol: '£' },
  JPY: { name: 'Japon Yeni', flag: '🇯🇵', symbol: '¥' },
  CHF: { name: 'İsviçre Frangı', flag: '🇨🇭', symbol: 'CHF' },
  AUD: { name: 'Avustralya Doları', flag: '🇦🇺', symbol: 'A$' },
  CAD: { name: 'Kanada Doları', flag: '🇨🇦', symbol: 'C$' },
  CNY: { name: 'Çin Yuanı', flag: '🇨🇳', symbol: '¥' },
  TRY: { name: 'Türk Lirası', flag: '🇹🇷', symbol: '₺' },
  RUB: { name: 'Rus Rublesi', flag: '🇷🇺', symbol: '₽' },
  INR: { name: 'Hindistan Rupisi', flag: '🇮🇳', symbol: '₹' },
  BRL: { name: 'Brezilya Reali', flag: '🇧🇷', symbol: 'R$' },
  KRW: { name: 'Güney Kore Wonu', flag: '🇰🇷', symbol: '₩' },
  MXN: { name: 'Meksika Pesosu', flag: '🇲🇽', symbol: '$' },
  SGD: { name: 'Singapur Doları', flag: '🇸🇬', symbol: 'S$' },
  HKD: { name: 'Hong Kong Doları', flag: '🇭🇰', symbol: 'HK$' },
  NOK: { name: 'Norveç Kronu', flag: '🇳🇴', symbol: 'kr' },
  SEK: { name: 'İsveç Kronu', flag: '🇸🇪', symbol: 'kr' },
  DKK: { name: 'Danimarka Kronu', flag: '🇩🇰', symbol: 'kr' },
  PLN: { name: 'Polonya Zlotisi', flag: '🇵🇱', symbol: 'zł' },
  ZAR: { name: 'Güney Afrika Randı', flag: '🇿🇦', symbol: 'R' },
  NZD: { name: 'Yeni Zelanda Doları', flag: '🇳🇿', symbol: 'NZ$' },
  THB: { name: 'Tayland Bahtı', flag: '🇹🇭', symbol: '฿' },
  MYR: { name: 'Malezya Ringiti', flag: '🇲🇾', symbol: 'RM' },
  IDR: { name: 'Endonezya Rupisi', flag: '🇮🇩', symbol: 'Rp' },
  PHP: { name: 'Filipin Pesosu', flag: '🇵🇭', symbol: '₱' },
  CZK: { name: 'Çek Korunası', flag: '🇨🇿', symbol: 'Kč' },
  HUF: { name: 'Macar Forinti', flag: '🇭🇺', symbol: 'Ft' },
  ILS: { name: 'İsrail Şekeli', flag: '🇮🇱', symbol: '₪' },
  BGN: { name: 'Bulgar Levası', flag: '🇧🇬', symbol: 'лв' },
  RON: { name: 'Romen Leyi', flag: '🇷🇴', symbol: 'lei' },
  ISK: { name: 'İzlanda Kronası', flag: '🇮🇸', symbol: 'kr' },
}

// Get latest exchange rates
export async function getLatestRates(base = 'EUR') {
  try {
    const response = await fetch(`${BASE_URL}/latest?from=${base}`)
    if (!response.ok) throw new Error('Failed to fetch rates')
    return await response.json()
  } catch (error) {
    console.error('Error fetching latest rates:', error)
    throw error
  }
}

// Get historical rates for a specific date
export async function getHistoricalRates(date, base = 'EUR') {
  try {
    const response = await fetch(`${BASE_URL}/${date}?from=${base}`)
    if (!response.ok) throw new Error('Failed to fetch historical rates')
    return await response.json()
  } catch (error) {
    console.error('Error fetching historical rates:', error)
    throw error
  }
}

// Get time series data for charts
export async function getTimeSeries(startDate, endDate, base = 'EUR', symbols = null) {
  try {
    let url = `${BASE_URL}/${startDate}..${endDate}?from=${base}`
    if (symbols) {
      url += `&to=${symbols}`
    }
    const response = await fetch(url)
    if (!response.ok) throw new Error('Failed to fetch time series')
    return await response.json()
  } catch (error) {
    console.error('Error fetching time series:', error)
    throw error
  }
}

// Convert currency
export async function convertCurrency(amount, from, to) {
  try {
    const response = await fetch(`${BASE_URL}/latest?amount=${amount}&from=${from}&to=${to}`)
    if (!response.ok) throw new Error('Failed to convert currency')
    return await response.json()
  } catch (error) {
    console.error('Error converting currency:', error)
    throw error
  }
}

// Get available currencies from API
export async function getAvailableCurrencies() {
  try {
    const response = await fetch(`${BASE_URL}/currencies`)
    if (!response.ok) throw new Error('Failed to fetch currencies')
    return await response.json()
  } catch (error) {
    console.error('Error fetching currencies:', error)
    throw error
  }
}

// Helper: Format date for API (YYYY-MM-DD)
export function formatDateForAPI(date) {
  return date.toISOString().split('T')[0]
}

// Helper: Get date N days ago
export function getDateDaysAgo(days) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return formatDateForAPI(date)
}

// Helper: Calculate percentage change
export function calculateChange(current, previous) {
  if (!previous || previous === 0) return 0
  return ((current - previous) / previous) * 100
}

// Simulate real-time updates with small random fluctuations
export function simulateRateUpdate(rate, volatility = 0.001) {
  const change = (Math.random() - 0.5) * 2 * volatility
  return rate * (1 + change)
}

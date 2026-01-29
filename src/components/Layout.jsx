import { Outlet, Link, useLocation } from 'react-router-dom'
import { 
  TrendingUp, 
  LayoutDashboard, 
  Globe, 
  Settings,
  Bell,
  Search,
  ChevronDown,
  Activity
} from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Piyasalar', href: '/markets', icon: Globe },
]

export default function Layout() {
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-dark-800/50 rounded-none">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-shadow duration-300">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-dark-950 animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-white tracking-tight">Market Pulse</h1>
                <p className="text-[10px] text-dark-400 uppercase tracking-widest">Pro Trading Platform</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-600/20 text-primary-400'
                        : 'text-dark-300 hover:text-white hover:bg-dark-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="hidden lg:flex items-center relative">
                <Search className="absolute left-3 w-4 h-4 text-dark-500" />
                <input
                  type="text"
                  placeholder="Döviz ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 bg-dark-900/50 border border-dark-700/50 rounded-lg text-sm text-gray-100 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-dark-400 hover:text-white hover:bg-dark-800/50 rounded-lg transition-all duration-200">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* Settings */}
              <button className="p-2 text-dark-400 hover:text-white hover:bg-dark-800/50 rounded-lg transition-all duration-200">
                <Settings className="w-5 h-5" />
              </button>

              {/* Live Indicator */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-emerald-400">CANLI</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Ticker Bar */}
      <TickerBar />

      {/* Main Content */}
      <main className="pt-28 pb-8">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-800/50 py-6 mt-auto">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-dark-400">
              <Activity className="w-4 h-4 text-primary-500" />
              <span>Market Pulse © 2026</span>
              <span className="text-dark-600">|</span>
              <span>Profesyonel Piyasa Takip Platformu</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-dark-500">
              <span>Veriler: ECB</span>
              <span className="text-dark-600">|</span>
              <span>Güncelleme: 5 saniye</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Animated Ticker Bar
function TickerBar() {
  const tickerData = [
    { pair: 'EUR/USD', rate: '1.0842', change: '+0.12%', positive: true },
    { pair: 'EUR/GBP', rate: '0.8563', change: '-0.08%', positive: false },
    { pair: 'EUR/JPY', rate: '162.45', change: '+0.34%', positive: true },
    { pair: 'EUR/TRY', rate: '32.87', change: '+0.56%', positive: true },
    { pair: 'EUR/CHF', rate: '0.9421', change: '-0.05%', positive: false },
    { pair: 'EUR/AUD', rate: '1.6523', change: '+0.18%', positive: true },
    { pair: 'EUR/CAD', rate: '1.4712', change: '+0.09%', positive: true },
    { pair: 'EUR/CNY', rate: '7.8234', change: '-0.15%', positive: false },
  ]

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-dark-900/80 backdrop-blur-md border-b border-dark-800/30 overflow-hidden">
      <div className="flex animate-marquee">
        {[...tickerData, ...tickerData].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-6 py-2 border-r border-dark-800/30 whitespace-nowrap"
          >
            <span className="text-xs font-medium text-dark-300">{item.pair}</span>
            <span className="text-xs font-mono text-white">{item.rate}</span>
            <span className={`text-xs font-medium ${item.positive ? 'text-emerald-400' : 'text-red-400'}`}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

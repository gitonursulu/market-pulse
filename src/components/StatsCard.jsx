const colorClasses = {
  primary: {
    bg: 'bg-primary-500/10',
    border: 'border-primary-500/20',
    icon: 'text-primary-400',
    text: 'text-primary-400'
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    icon: 'text-emerald-400',
    text: 'text-emerald-400'
  },
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    icon: 'text-red-400',
    text: 'text-red-400'
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    icon: 'text-amber-400',
    text: 'text-amber-400'
  }
}

export default function StatsCard({ title, value, subtitle, icon: Icon, color = 'primary' }) {
  const colors = colorClasses[color]

  return (
    <div className="glass-card p-5 flex items-start gap-4">
      <div className={`w-12 h-12 ${colors.bg} border ${colors.border} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${colors.icon}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-dark-400 mb-1">{title}</p>
        <p className={`text-2xl font-bold ${colors.text}`}>{value}</p>
        <p className="text-xs text-dark-500 mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

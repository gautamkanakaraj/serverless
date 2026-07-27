import { Layers, Zap, Activity, Clock } from 'lucide-react'

export default function StatsBar({ deploymentCount = 18 }) {
  const stats = [
    { label: 'Total Functions', value: '12', icon: Layers, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'Deployments', value: deploymentCount.toString(), icon: Zap, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Invocations', value: '5,230', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Avg Cold Start', value: '0.8 ms', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 bg-panel/50 border-b border-border select-none">
      {stats.map((item, idx) => {
        const Icon = item.icon
        return (
          <div 
            key={idx} 
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-card/60 border border-border/60 hover:border-slate-700 transition-colors shadow-sm"
          >
            <div className={`p-2 rounded-md ${item.bg} ${item.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{item.label}</p>
              <p className="text-sm font-bold text-slate-100">{item.value}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

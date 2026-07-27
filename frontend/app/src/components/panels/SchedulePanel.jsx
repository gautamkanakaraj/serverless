import { Clock } from 'lucide-react'

export default function SchedulePanel({ cronEnabled, cronExpr, onToggle, onChange }) {
  const presets = [
    { label: 'Every 5 Minutes', value: '*/5 * * * *' },
    { label: 'Hourly', value: '0 * * * *' },
    { label: 'Daily Midnight', value: '0 0 * * *' },
    { label: 'Weekly (Mon 9am)', value: '0 9 * * 1' },
    { label: 'Custom Expression...', value: 'custom' },
  ]

  return (
    <div className="p-3 rounded-xl bg-slate-900/40 border border-border/60 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          Automated Cron Schedule
        </span>

        {/* Toggle switch */}
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={cronEnabled}
            onChange={(e) => onToggle(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-8 h-4.5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-indigo-600"></div>
        </label>
      </div>

      {cronEnabled && (
        <div className="space-y-2 pt-1 animate-in fade-in duration-200">
          <select
            value={presets.some(p => p.value === cronExpr) ? cronExpr : 'custom'}
            onChange={(e) => {
              if (e.target.value !== 'custom') onChange(e.target.value)
            }}
            className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:border-indigo-500 outline-none"
          >
            {presets.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>

          <input
            type="text"
            value={cronExpr}
            onChange={(e) => onChange(e.target.value)}
            placeholder="* * * * *"
            className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 font-mono text-xs text-indigo-300 focus:border-indigo-500 outline-none"
          />
        </div>
      )}
    </div>
  )
}

import { Code2, Cpu, ShieldCheck } from 'lucide-react'

export default function RuntimeSelector({ lang, onLangChange }) {
  const runtimes = [
    {
      id: 'javascript',
      name: 'JavaScript (Goja)',
      desc: 'Sub-millisecond V8 engine',
      icon: Code2,
      badge: 'V8 Fast',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    {
      id: 'python',
      name: 'Python Isolate',
      desc: 'Restricted Python 3.10',
      icon: Cpu,
      badge: 'WASM',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
  ]

  return (
    <div className="space-y-2">
      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
        Execution Runtime
      </label>
      <div className="space-y-2">
        {runtimes.map((r) => {
          const Icon = r.icon
          const isSelected = lang === r.id
          return (
            <div
              key={r.id}
              onClick={() => onLangChange(r.id)}
              className={`p-2.5 rounded-lg border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-indigo-500/10 border-indigo-500/50 shadow-sm'
                  : 'bg-slate-900/40 border-border/60 hover:border-slate-700 hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-md ${isSelected ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isSelected ? 'text-indigo-200' : 'text-slate-200'}`}>
                      {r.name}
                    </p>
                    <p className="text-[10px] text-slate-400">{r.desc}</p>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${r.badgeColor}`}>
                  {r.badge}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

import { Code2, Globe, Cpu, CheckCircle2 } from 'lucide-react'

export default function FunctionMeta({ functionName, lang, publicUrl }) {
  const isJs = lang === 'javascript'

  return (
    <div className="px-4 py-2 bg-slate-900/60 border-b border-border flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 font-bold text-slate-200">
          <span className="text-slate-400 font-mono text-[11px]">Function:</span>
          <span className="bg-slate-800 border border-slate-700 px-2 py-0.5 rounded font-mono text-indigo-300">
            {functionName || 'hello-world'}
          </span>
        </div>

        <div className="h-3.5 w-px bg-border hidden sm:block" />

        <div className="flex items-center gap-1.5 text-slate-400">
          {isJs ? <Code2 className="w-3.5 h-3.5 text-amber-400" /> : <Cpu className="w-3.5 h-3.5 text-blue-400" />}
          <span>{isJs ? 'JavaScript (Goja)' : 'Python 3.10 Isolate'}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {publicUrl && (
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-[11px] bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
            <Globe className="w-3 h-3 text-indigo-400" />
            <span className="truncate max-w-[200px]">{publicUrl}</span>
          </div>
        )}

        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium">
          <CheckCircle2 className="w-3 h-3" />
          <span>Active</span>
        </div>
      </div>
    </div>
  )
}

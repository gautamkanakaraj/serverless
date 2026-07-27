import { Zap, Cpu, Database, Activity } from 'lucide-react'

export default function StatusBar({ user, wsStatus, hasDb }) {
  const email = user?.email || 'mock-user@nanolambda.dev'

  return (
    <footer className="h-6 bg-accent border-t border-accent-hover/50 flex items-center justify-between px-3 text-[11px] font-medium text-white/90 shrink-0 select-none">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1 font-bold">
          <Zap className="w-3 h-3 fill-white" />
          Mini Lambda Platform
        </span>

        <span className="text-white/40">|</span>

        <span className="flex items-center gap-1 text-white/80">
          <Cpu className="w-3 h-3" />
          Go Control Plane (Goja Isolate)
        </span>

        <span className="text-white/40 hidden sm:inline">|</span>

        <span className="flex items-center gap-1 text-white/80 hidden sm:inline">
          <Database className="w-3 h-3" />
          {hasDb ? 'Postgres DB Connected' : 'In-Memory Mock Mode'}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-white/80 truncate max-w-[160px] sm:max-w-none">{email}</span>
        <span className="text-white/40">|</span>
        <span className="text-white/80">UTF-8</span>
        <span className="text-white/40">|</span>
        <span className="flex items-center gap-1 text-emerald-200">
          <Activity className="w-3 h-3" />
          v1.0.0 Ready
        </span>
      </div>
    </footer>
  )
}

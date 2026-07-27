import { useRef, useEffect } from 'react'
import { Terminal as TermIcon, Trash2, Wifi, ShieldCheck } from 'lucide-react'

export default function Terminal({ logs, wsStatus, onClear }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  const getLineStyle = (line) => {
    if (line.includes('[Error]') || line.includes('❌') || line.includes('Failed') || line.includes('error')) {
      return 'text-rose-400 font-semibold'
    }
    if (line.includes('✅') || line.includes('Success') || line.includes('Complete')) {
      return 'text-emerald-400 font-semibold'
    }
    if (line.includes('[WS]') || line.includes('[System]') || line.includes('[Auth]')) {
      return 'text-indigo-300'
    }
    if (line.includes('🌐') || line.includes('http')) {
      return 'text-purple-300 underline'
    }
    return 'text-emerald-400/90'
  }

  return (
    <div className="h-48 bg-terminal border-t border-border flex flex-col shrink-0 overflow-hidden font-mono text-xs select-text">
      {/* Terminal Bar */}
      <div className="h-7 bg-panel border-b border-border/80 px-3 flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-background/60 border border-border/50 text-[11px] font-semibold text-emerald-400">
            <TermIcon className="w-3 h-3 text-emerald-400" />
            <span>TERMINAL / LIVE LOGS</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-slate-400">
            <span className={`w-1.5 h-1.5 rounded-full ${wsStatus === 'live' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span>{wsStatus === 'live' ? 'Connected ● Live' : 'Connecting...'}</span>
          </div>
        </div>

        <button
          onClick={onClear}
          className="p-1 rounded text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          title="Clear Terminal Output"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Terminal Output */}
      <div ref={scrollRef} className="flex-1 p-3 overflow-y-auto space-y-1 leading-relaxed">
        {logs.map((line, idx) => (
          <div key={idx} className={`break-all ${getLineStyle(line)}`}>
            {line}
          </div>
        ))}
        <div className="inline-block w-2 h-4 bg-emerald-400/80 animate-pulse ml-0.5 align-middle" />
      </div>
    </div>
  )
}

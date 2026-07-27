import { useState } from 'react'
import { 
  Rocket, Cpu, HardDrive, Timer, MapPin, CheckCircle, 
  Loader2, Sparkles, AlertCircle 
} from 'lucide-react'
import RuntimeSelector from './RuntimeSelector'
import EndpointCard from './EndpointCard'
import SchedulePanel from './SchedulePanel'
import { toast } from 'sonner'

export default function DeployPanel({
  lang,
  onLangChange,
  deploying,
  publicUrl,
  cronEnabled,
  cronExpr,
  onCronToggle,
  onCronChange,
  onDeploy
}) {
  const [deployStep, setDeployStep] = useState('')

  const handleDeployClick = async () => {
    setDeployStep('Uploading payload...')
    setTimeout(() => setDeployStep('Compiling code...'), 400)
    setTimeout(() => setDeployStep('Sandbox Ready...'), 800)
    setTimeout(() => setDeployStep('Generating Endpoint...'), 1200)

    try {
      await onDeploy()
      setDeployStep('Deployment Complete!')
      toast.success('Function successfully deployed to sandbox!')
    } catch (err) {
      setDeployStep('Deployment Failed')
      toast.error('Deployment failed: ' + err.message)
    } finally {
      setTimeout(() => setDeployStep(''), 2000)
    }
  }

  const isJs = lang === 'javascript'

  return (
    <aside className="w-72 bg-sidebar border-l border-border flex flex-col shrink-0 overflow-y-auto select-none p-3.5 space-y-4">
      {/* Deployment Configuration Card */}
      <div className="p-3.5 rounded-xl glass-card border border-border/80 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Rocket className="w-3.5 h-3.5 text-indigo-400" />
            Deployment
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
            Production
          </span>
        </div>

        {/* Runtime info specs grid */}
        <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-border/50">
          <div className="p-2 rounded-lg bg-background/50 border border-border/40">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase">
              <Cpu className="w-3 h-3 text-slate-500" />
              Runtime
            </div>
            <p className="font-semibold text-slate-200 mt-0.5 truncate">{isJs ? 'JS Goja' : 'Python'}</p>
          </div>

          <div className="p-2 rounded-lg bg-background/50 border border-border/40">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase">
              <HardDrive className="w-3 h-3 text-slate-500" />
              Memory
            </div>
            <p className="font-semibold text-slate-200 mt-0.5">128 MB</p>
          </div>

          <div className="p-2 rounded-lg bg-background/50 border border-border/40">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase">
              <Timer className="w-3 h-3 text-slate-500" />
              Timeout
            </div>
            <p className="font-semibold text-slate-200 mt-0.5">2 sec</p>
          </div>

          <div className="p-2 rounded-lg bg-background/50 border border-border/40">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase">
              <MapPin className="w-3 h-3 text-slate-500" />
              Region
            </div>
            <p className="font-semibold text-slate-200 mt-0.5">Local Edge</p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs">
          <span className="text-slate-400 text-[11px]">System Status</span>
          <span className="flex items-center gap-1 font-semibold text-emerald-400 text-[11px]">
            <CheckCircle className="w-3 h-3" /> Ready
          </span>
        </div>

        {/* Large Floating Deploy Button */}
        <button
          onClick={handleDeployClick}
          disabled={deploying}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs tracking-wide shadow-glow hover:shadow-indigo-500/40 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
        >
          {deploying ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>{deployStep || 'Deploying...'}</span>
            </>
          ) : (
            <>
              <Rocket className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <span>🚀 Deploy Function</span>
            </>
          )}
        </button>

        {deployStep && (
          <p className="text-[10px] text-center font-mono text-indigo-300 animate-pulse">
            {deployStep}
          </p>
        )}
      </div>

      {/* Endpoint Card */}
      <EndpointCard publicUrl={publicUrl} />

      {/* Runtime Selection Cards */}
      <RuntimeSelector lang={lang} onLangChange={onLangChange} />

      {/* Automated Schedule Settings */}
      <SchedulePanel 
        cronEnabled={cronEnabled}
        cronExpr={cronExpr}
        onToggle={onCronToggle}
        onChange={onCronChange}
      />
    </aside>
  )
}

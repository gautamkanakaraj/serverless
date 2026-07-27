import { useState } from 'react'
import { Database, X, Sparkles, Key, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function DbModal({ onClose, onSuccess, logToTerminal }) {
  const [connStr, setConnStr] = useState('')
  const [status, setStatus] = useState(null)
  const [saving, setSaving] = useState(false)
  const [provisioning, setProvisioning] = useState(false)

  const handleSave = async () => {
    if (!connStr.trim()) {
      setStatus({ type: 'error', msg: 'Connection string cannot be empty.' })
      return
    }
    setSaving(true)
    setStatus({ type: 'info', msg: 'Testing database connection...' })
    try {
      const res = await fetch('/api/settings/db', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connection_string: connStr }),
      })
      if (!res.ok) throw new Error(await res.text() || 'Error ' + res.status)
      setStatus({ type: 'success', msg: 'Database connected and schema initialized successfully!' })
      toast.success('Neon Postgres Database Connected!')
      if (logToTerminal) logToTerminal('✅ Neon Postgres database connected.')
      onSuccess(true)
      setTimeout(onClose, 1400)
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed: ' + err.message })
      toast.error('Database connection failed')
    } finally {
      setSaving(false)
    }
  }

  const handleProvision = async () => {
    setProvisioning(true)
    setStatus({ type: 'info', msg: 'Requesting automated Neon database provisioning...' })
    try {
      const res = await fetch('/api/settings/db/provision', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) throw new Error(await res.text() || 'Error ' + res.status)
      const data = await res.json()
      if (data.connection_string) setConnStr(data.connection_string)
      setStatus({ type: 'success', msg: 'Neon database provisioned and connected!' })
      toast.success('Auto-provisioned Neon Postgres DB!')
      if (logToTerminal) logToTerminal('⚡ Auto-provisioned Neon database.')
      onSuccess(true)
      setTimeout(onClose, 1400)
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed: ' + err.message })
      toast.error('Provisioning failed')
    } finally {
      setProvisioning(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md glass-card rounded-2xl p-6 border border-border shadow-2xl relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-100 font-bold text-base">
            <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <span>Database Setup</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Connect your Neon Postgres database to isolate user functions, persist execution logs, and enable dedicated schema migrations.
        </p>

        {/* Connection String Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-indigo-400" />
            Postgres Connection String
          </label>
          <input
            type="password"
            value={connStr}
            onChange={(e) => setConnStr(e.target.value)}
            placeholder="postgresql://user:pass@ep-host.neon.tech/neondb?sslmode=require"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:border-indigo-500 outline-none transition-colors"
          />
        </div>

        {/* Status Alert */}
        {status && (
          <div className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
            status.type === 'success' 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : status.type === 'error'
              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
          }`}>
            {status.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            {status.type === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
            {status.type === 'info' && <Loader2 className="w-4 h-4 shrink-0 animate-spin" />}
            <span>{status.msg}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save & Connect'}
          </button>

          <button
            onClick={onClose}
            className="py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
        </div>

        <div className="border-t border-border/60 my-2" />

        {/* Auto-provision Button */}
        <div className="space-y-2">
          <p className="text-[11px] text-slate-400">Or provision a managed Neon database automatically:</p>
          <button
            onClick={handleProvision}
            disabled={provisioning}
            className="w-full py-2 px-4 rounded-xl bg-slate-800/80 hover:bg-indigo-950/40 text-indigo-300 border border-indigo-500/30 font-semibold text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {provisioning ? (
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
            ) : (
              <Sparkles className="w-4 h-4 text-indigo-400" />
            )}
            <span>⚡ Auto-Provision Neon Database</span>
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import './DbModal.css'

export default function DbModal({ onClose, onSuccess, logToTerminal }) {
  const [connStr, setConnStr] = useState('')
  const [status, setStatus] = useState(null) // { type: 'success'|'error'|'info', msg }
  const [saving, setSaving] = useState(false)
  const [provisioning, setProvisioning] = useState(false)

  async function handleSave() {
    if (!connStr.trim()) { setStatus({ type: 'error', msg: 'Connection string is required.' }); return }
    setSaving(true)
    setStatus({ type: 'info', msg: 'Testing connection…' })
    try {
      const res = await fetch('/api/settings/db', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connection_string: connStr }),
      })
      if (!res.ok) throw new Error(await res.text() || 'Error ' + res.status)
      setStatus({ type: 'success', msg: 'Database connected successfully!' })
      logToTerminal('✅ Database connected.')
      onSuccess(true)
      setTimeout(onClose, 1400)
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed: ' + err.message })
    } finally {
      setSaving(false)
    }
  }

  async function handleProvision() {
    setProvisioning(true)
    setStatus({ type: 'info', msg: 'Requesting database provisioning…' })
    try {
      const res = await fetch('/api/settings/db/provision', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) throw new Error(await res.text() || 'Error ' + res.status)
      const data = await res.json()
      if (data.connection_string) setConnStr(data.connection_string)
      setStatus({ type: 'success', msg: 'Database provisioned and connected!' })
      logToTerminal('✅ Neon database provisioned.')
      onSuccess(true)
      setTimeout(onClose, 1400)
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed: ' + err.message })
    } finally {
      setProvisioning(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-title">
            <span>🗄️</span>
            <span>Database Settings</span>
          </div>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <p className="modal-subtitle">
          Connect a Neon Postgres database to persist your functions and execution logs.
        </p>

        <label className="modal-label">Connection String</label>
        <input
          type="password"
          className="modal-input"
          value={connStr}
          onChange={e => setConnStr(e.target.value)}
          placeholder="postgresql://user:pass@host/db?sslmode=require"
          onKeyDown={e => e.key === 'Enter' && handleSave()}
        />

        {status && (
          <div className={`modal-status ${status.type}`}>
            {status.msg}
          </div>
        )}

        <div className="modal-actions">
          <button className="modal-btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Connecting…' : 'Save & Connect'}
          </button>
          <button className="modal-btn-secondary" onClick={onClose}>Cancel</button>
        </div>

        <div className="modal-divider" />

        <p className="modal-provision-hint">Or let us provision a free Neon database for you:</p>
        <button className="modal-provision-btn" onClick={handleProvision} disabled={provisioning}>
          {provisioning ? (
            <><span className="provision-spinner" /> Provisioning…</>
          ) : (
            <><span>⚡</span> Auto-Provision Database (Neon)</>
          )}
        </button>
      </div>
    </div>
  )
}

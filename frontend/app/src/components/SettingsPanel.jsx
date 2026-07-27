import './SettingsPanel.css'

const CRON_PRESETS = [
  { value: '*/5 * * * *',  label: 'Every 5 minutes' },
  { value: '0 * * * *',    label: 'Hourly' },
  { value: '0 0 * * *',    label: 'Daily midnight' },
  { value: '0 9 * * 1',    label: 'Monday 9am' },
  { value: 'custom',       label: 'Custom…' },
]

export default function SettingsPanel({
  user, deploying, publicUrl, cronEnabled, cronExpr,
  onCronToggle, onCronChange, onDeploy, onDbSettings,
}) {
  const hasDb = user?.has_db

  function handleCronPresetChange(e) {
    const val = e.target.value
    if (val !== 'custom') onCronChange(val)
  }

  function copyUrl() {
    if (publicUrl) {
      navigator.clipboard.writeText(publicUrl)
    }
  }

  return (
    <aside className="settings-panel">

      {/* ---- DEPLOY ---- */}
      <section className="sp-section">
        <div className="sp-section-title">
          <span className="sp-section-icon">🚀</span> Deploy
        </div>

        <button
          className="deploy-btn"
          onClick={onDeploy}
          disabled={deploying}
          id="deployBtn"
        >
          {deploying ? (
            <>
              <span className="deploy-spinner" />
              Deploying…
            </>
          ) : (
            <>
              <span>🚀</span>
              Deploy Function
            </>
          )}
        </button>

        {publicUrl && (
          <div className="url-row">
            <input
              className="url-input"
              value={publicUrl}
              readOnly
              title={publicUrl}
            />
            <button className="url-copy-btn" onClick={copyUrl} title="Copy URL">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>
        )}
      </section>

      {/* ---- SCHEDULE ---- */}
      <section className="sp-section">
        <div className="sp-section-title">
          <span className="sp-section-icon">⏰</span> Schedule
        </div>

        <div className="toggle-row">
          <span className="toggle-label">Enable cron schedule</span>
          <label className="toggle-switch">
            <input type="checkbox" checked={cronEnabled} onChange={e => onCronToggle(e.target.checked)} />
            <span className="toggle-track"><span className="toggle-thumb" /></span>
          </label>
        </div>

        {cronEnabled && (
          <div className="schedule-config">
            <select
              className="sp-select"
              onChange={handleCronPresetChange}
              defaultValue="*/5 * * * *"
            >
              {CRON_PRESETS.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            <input
              type="text"
              className="sp-input"
              value={cronExpr}
              onChange={e => onCronChange(e.target.value)}
              placeholder="* * * * *"
            />
          </div>
        )}
      </section>

      {/* ---- DATABASE ---- */}
      <section className="sp-section">
        <div className="sp-section-title">
          <span className="sp-section-icon">🗄️</span> Database
        </div>

        <div className={`db-badge ${hasDb ? 'connected' : 'disconnected'}`}>
          {hasDb ? '● Connected' : '● No DB Connected'}
        </div>

        <button className="sp-secondary-btn" onClick={onDbSettings}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          Manage Database
        </button>
      </section>

      {/* ---- RUNTIME INFO ---- */}
      <section className="sp-section">
        <div className="sp-section-title">
          <span className="sp-section-icon">⚙️</span> Runtime
        </div>
        <div className="runtime-grid">
          <span className="rt-key">Engine</span>   <span className="rt-val">V8 Isolate</span>
          <span className="rt-key">Timeout</span>   <span className="rt-val">30s</span>
          <span className="rt-key">Memory</span>    <span className="rt-val">128 MB</span>
          <span className="rt-key">Cold start</span><span className="rt-val success">~0.8ms</span>
        </div>
      </section>

    </aside>
  )
}

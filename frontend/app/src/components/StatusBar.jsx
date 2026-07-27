import './StatusBar.css'

export default function StatusBar({ user, wsStatus, hasDb }) {
  const wsLabel = { live: '⬤ Live', connecting: '◌ Connecting', error: '⊗ Error' }[wsStatus] || ''
  const dbLabel = hasDb ? '🟢 Postgres' : '🟡 In-Memory'
  const email = user?.email || '—'

  return (
    <div className="statusbar">
      <span className="statusbar-item brand">⚡ NanoLambda</span>
      <span className="statusbar-sep" />
      <span className={`statusbar-item ws-${wsStatus}`}>{wsLabel}</span>
      <span className="statusbar-item">{dbLabel}</span>

      <span className="statusbar-spacer" />

      <span className="statusbar-item dim">{email}</span>
      <span className="statusbar-sep" />
      <span className="statusbar-item dim">JavaScript</span>
      <span className="statusbar-sep" />
      <span className="statusbar-item dim">UTF-8</span>
    </div>
  )
}

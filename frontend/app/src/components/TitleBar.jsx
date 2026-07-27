import { useState, useRef, useEffect } from 'react'
import './TitleBar.css'

export default function TitleBar({ user, wsStatus, onSettings, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const email = user?.email || '—'
  const initial = email[0]?.toUpperCase() || '?'

  const wsColor = { live: '#10b981', connecting: '#f59e0b', error: '#ef4444' }[wsStatus] || '#f59e0b'
  const wsLabel = { live: 'Live', connecting: 'Connecting…', error: 'Error' }[wsStatus] || '…'

  return (
    <header className="titlebar">
      {/* Logo */}
      <div className="titlebar-logo">
        <div className="titlebar-logo-icon">⚡</div>
        <span className="titlebar-logo-name">NanoLambda</span>
      </div>

      {/* Search */}
      <div className="titlebar-search">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <span>Search commands, functions…</span>
        <kbd>⌘P</kbd>
      </div>

      {/* Right actions */}
      <div className="titlebar-actions">
        <div className="titlebar-ws">
          <span className="titlebar-ws-dot" style={{ background: wsColor, boxShadow: `0 0 6px ${wsColor}` }} />
          <span className="titlebar-ws-label">{wsLabel}</span>
        </div>

        <button className="titlebar-icon-btn" onClick={onSettings} title="Database Settings">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>

        <button className="titlebar-icon-btn" title="Documentation">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </button>

        {/* User avatar + menu */}
        <div className="titlebar-avatar-wrap" ref={menuRef}>
          <button
            className={`titlebar-avatar ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(p => !p)}
          >
            {initial}
          </button>
          {menuOpen && (
            <div className="user-menu">
              <div className="user-menu-email">{email}</div>
              <div className="user-menu-divider" />
              <button className="user-menu-item">👤 Profile</button>
              <button className="user-menu-item">💳 Billing</button>
              <div className="user-menu-divider" />
              <button className="user-menu-item danger" onClick={onLogout}>🚪 Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

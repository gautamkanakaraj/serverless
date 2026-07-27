import { useRef, useEffect } from 'react'
import './Terminal.css'

export default function Terminal({ logs, wsStatus, onClear }) {
  const outputRef = useRef(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [logs])

  const wsColor = { live: 'var(--term-green)', connecting: 'var(--warning)', error: 'var(--error)' }[wsStatus] || 'var(--warning)'

  return (
    <div className="terminal-panel">
      <div className="terminal-bar">
        <div className="terminal-tab active">
          <span className="terminal-ws-dot" style={{ background: wsColor, boxShadow: `0 0 5px ${wsColor}` }} />
          TERMINAL
        </div>
        <div className="terminal-tab">OUTPUT</div>
        <div className="terminal-tab">PROBLEMS</div>
        <button className="terminal-clear-btn" onClick={onClear} title="Clear terminal">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
      </div>

      <div className="terminal-output" ref={outputRef}>
        {logs.map((line, i) => (
          <div key={i} className={`terminal-line ${getLineClass(line)}`}>
            {line}
          </div>
        ))}
        <div className="terminal-cursor">▊</div>
      </div>
    </div>
  )
}

function getLineClass(line) {
  if (line.includes('[Error]') || line.includes('❌') || line.includes('error')) return 'line-error'
  if (line.includes('✅') || line.includes('success') || line.includes('Success')) return 'line-success'
  if (line.includes('[WS]') || line.includes('[System]') || line.includes('[Auth]')) return 'line-system'
  if (line.includes('🌐') || line.includes('Live at')) return 'line-url'
  return ''
}

import { useEffect } from 'react'
import './Sidebar.css'

const TEMPLATES = {
  javascript: {
    basic: `// ⚡ NanoLambda — Serverless Function (JavaScript)
function handler(event) {
  console.log('Function invoked!', event)

  const name = event.query?.name || 'World'

  return {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: \`Hello, \${name}! 👋\`,
      timestamp: new Date().toISOString(),
      runtime: 'NanoLambda V8 Isolate',
    }),
  }
}`,
    rest: `// 🌐 REST API Endpoint — NanoLambda
function handler(event) {
  const { method, query, body } = event
  console.log(\`[\${method}] handler called\`)

  if (method === 'GET') {
    return {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'ok', query }),
    }
  }

  if (method === 'POST') {
    const payload = JSON.parse(body || '{}')
    return {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ created: true, received: payload }),
    }
  }

  return { status: 405, body: 'Method Not Allowed' }
}`,
    html: `// 🎨 Serverless HTML Site — NanoLambda
function handler(event) {
  const visitor = event.query?.name || 'Guest'

  const html = \`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>NanoLambda Site</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center;
           justify-content:center; background:#0a0a14; font-family:sans-serif; }
    .card { background:#161622; border:1px solid rgba(124,58,237,.25);
            border-radius:16px; padding:48px; text-align:center; }
    h1 { color:#c4b5fd; }
    p  { color:#94a3b8; margin:12px 0 24px; }
    button { background:#7c3aed; color:#fff; border:none;
             padding:12px 28px; border-radius:8px; cursor:pointer; font-size:1rem; }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚡ Hello, \${visitor}!</h1>
    <p>Served from a NanoLambda serverless function.</p>
    <button onclick="alert('Running at the edge! 🚀')">Click Me</button>
  </div>
</body>
</html>\`

  return { status: 200, headers: { 'Content-Type': 'text/html' }, body: html }
}`,
  },
  python: {
    basic: `# ⚡ NanoLambda — Serverless Function (Python)
import json

name = 'World'
print(f'Hello, {name}! 👋')
print(json.dumps({
    'message': f'Hello from Python, {name}!',
    'runtime': 'NanoLambda Python Sandbox',
}))`,
    rest: `# 🌐 REST API — NanoLambda Python
import json

data = {'status': 'ok', 'runtime': 'python', 'message': 'REST API active'}
print(json.dumps(data))`,
    html: `# 🎨 HTML Response — NanoLambda Python
print("""<!DOCTYPE html>
<html><head><title>NanoLambda</title></head>
<body style="background:#0a0a14;color:#c4b5fd;font-family:sans-serif;
             text-align:center;padding-top:100px">
  <h1>⚡ Hello from Python!</h1>
  <p style="color:#94a3b8">NanoLambda Python Sandbox</p>
</body></html>""")`,
  },
}

export { TEMPLATES }

const PRESETS = [
  { id: 'basic', label: 'Starter',  icon: '📄', badge: 'Default' },
  { id: 'rest',  label: 'REST API', icon: '🌐', badge: null },
  { id: 'html',  label: 'HTML Site', icon: '🎨', badge: null },
]

export default function Sidebar({ lang, preset, onLangChange, onPresetChange, fileName }) {
  // Notify parent of the template code whenever lang/preset changes
  useEffect(() => {
    // Parent (App) handles code via EditorPane — this is intentional
  }, [lang, preset])

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span>Explorer</span>
        <button className="sidebar-header-btn" title="New file">＋</button>
      </div>

      {/* Runtime switcher */}
      <div className="sidebar-section">
        <div className="sidebar-section-label">
          <span className="chevron">▾</span> Runtime
        </div>
        <div className="lang-switcher">
          {[
            { id: 'javascript', label: 'JavaScript', abbr: 'JS' },
            { id: 'python',     label: 'Python',     abbr: 'PY' },
          ].map(l => (
            <button
              key={l.id}
              className={`lang-chip ${lang === l.id ? 'active' : ''}`}
              onClick={() => onLangChange(l.id)}
              title={l.label}
            >
              {l.abbr}
            </button>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div className="sidebar-section sidebar-section-grow">
        <div className="sidebar-section-label">
          <span className="chevron">▾</span> Templates
        </div>
        {PRESETS.map(p => (
          <button
            key={p.id}
            className={`tree-item ${preset === p.id ? 'active' : ''}`}
            onClick={() => onPresetChange(p.id)}
          >
            <span className="tree-icon">{p.icon}</span>
            <span className="tree-label">
              {p.id === 'basic' ? fileName : p.label}
            </span>
            {p.badge && <span className="preset-badge">{p.badge}</span>}
          </button>
        ))}
      </div>
    </aside>
  )
}

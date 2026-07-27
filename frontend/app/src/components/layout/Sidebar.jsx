import { useState } from 'react'
import { 
  Folder, FileCode, Plus, ChevronDown, ChevronRight, 
  Globe, Code2, Cpu, Clock, Terminal, Flame, ShieldAlert, Sparkles, Check
} from 'lucide-react'

export const FUNCTION_TEMPLATES = {
  javascript: {
    basic: {
      name: 'hello-world',
      title: 'Basic Handler',
      icon: Code2,
      desc: 'Simple event handler returning JSON',
      code: `// ⚡ Mini Lambda — Serverless Function (JavaScript)
// Edit this function and click "🚀 Deploy Function" to go live.

function handler(event) {
  console.log("Function invoked with event:", event);

  const name = event.query?.name || "Developer";

  return {
    status: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: \`Hello, \${name}! Welcome to Mini Lambda.\`,
      timestamp: new Date().toISOString(),
      runtime: "Mini Lambda V8 Isolate (Goja)",
    })
  };
}`
    },
    rest: {
      name: 'rest-api',
      title: 'REST API',
      icon: Globe,
      desc: 'Multi-method HTTP API endpoint',
      code: `// 🌐 REST API Endpoint — Mini Lambda
function handler(event) {
  const { method, query, body } = event;
  console.log(\`[\${method}] /api/v1 request received\`);

  if (method === "GET") {
    return {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: true,
        endpoint: "GET /api/v1",
        params: query,
      })
    };
  }

  if (method === "POST") {
    let payload = {};
    try { payload = JSON.parse(body || "{}"); } catch (e) {}

    return {
      status: 201,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: true,
        action: "created",
        received_data: payload,
      })
    };
  }

  return { status: 405, body: "Method Not Allowed" };
}`
    },
    html: {
      name: 'html-site',
      title: 'HTML Site',
      icon: Flame,
      desc: 'Serverless SSR HTML page response',
      code: `// 🎨 Serverless HTML Site — Mini Lambda
function handler(event) {
  const visitor = event.query?.name || "Guest";

  const html = \`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Mini Lambda Cloud</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#0B1220; font-family:-apple-system,BlinkMacSystemFont,sans-serif; }
    .card { background:#1E293B; border:1px solid rgba(255,255,255,0.1); border-radius:16px; padding:48px; text-align:center; box-shadow:0 20px 40px rgba(0,0,0,0.5); }
    h1 { color:#818CF8; font-size:2rem; margin-bottom:8px; }
    p { color:#94A3B8; margin-bottom:24px; }
    button { background:#6366F1; color:#fff; border:none; padding:12px 24px; border-radius:8px; font-weight:600; cursor:pointer; }
    button:hover { background:#4F46E5; }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚡ Hello, \${visitor}!</h1>
    <p>This SSR HTML page is served live from a Mini Lambda isolate.</p>
    <button onclick="alert('Cold start: < 1ms 🚀')">Test Performance</button>
  </div>
</body>
</html>\`;

  return { status: 200, headers: { "Content-Type": "text/html" }, body: html };
}`
    },
    cron: {
      name: 'cron-job',
      title: 'Cron Scheduler',
      icon: Clock,
      desc: 'Scheduled automated task execution',
      code: `// ⏰ Scheduled Cron Worker — Mini Lambda
function handler(event) {
  const now = new Date().toISOString();
  console.log(\`[CRON TRIGGER] Automated task executed at \${now}\`);

  // Perform automated maintenance, data sync, or metrics logging here
  return {
    status: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cron_executed: true,
      timestamp: now,
      interval: "Every 5 Minutes",
    })
  };
}`
    },
    webhook: {
      name: 'webhook-handler',
      title: 'Webhook Receiver',
      icon: ShieldAlert,
      desc: 'Validate and process incoming webhooks',
      code: `// 🔒 Webhook Processing Endpoint — Mini Lambda
function handler(event) {
  console.log("Received incoming webhook notification");
  
  return {
    status: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      received: true,
      event_type: "user.created",
      timestamp: new Date().toISOString()
    })
  };
}`
    }
  },
  python: {
    basic: {
      name: 'hello-python',
      title: 'Python Isolate',
      icon: Cpu,
      desc: 'Python serverless function entry point',
      code: `# ⚡ Mini Lambda — Python Sandbox Function
import json
import sys

print("Python execution environment initialized")
user_name = "Developer"

result = {
    "status": 200,
    "message": f"Hello, {user_name}! Running on Python 3.10 Isolate",
    "version": sys.version.split()[0]
}

print(json.dumps(result))`
    },
    rest: {
      name: 'python-api',
      title: 'Python REST API',
      icon: Globe,
      desc: 'Structured JSON response endpoint',
      code: `# 🌐 Python REST API Endpoint — Mini Lambda
import json

response_data = {
    "success": True,
    "runtime": "Python WASM / Restricted",
    "status": "healthy"
}

print(json.dumps(response_data))`
    }
  }
}

export default function Sidebar({ 
  lang, 
  preset, 
  onSelectTemplate, 
  activeFunctionName,
  onSelectFunction 
}) {
  const [explorerOpen, setExplorerOpen] = useState(true)
  const [templatesOpen, setTemplatesOpen] = useState(true)

  const functionsList = [
    { name: 'hello-world', lang: 'javascript', active: activeFunctionName === 'hello-world' },
    { name: 'rest-api', lang: 'javascript', active: activeFunctionName === 'rest-api' },
    { name: 'html-site', lang: 'javascript', active: activeFunctionName === 'html-site' },
    { name: 'cron-job', lang: 'javascript', active: activeFunctionName === 'cron-job' },
    { name: 'hello-python', lang: 'python', active: activeFunctionName === 'hello-python' },
  ]

  const currentTemplates = FUNCTION_TEMPLATES[lang] || FUNCTION_TEMPLATES.javascript

  return (
    <aside className="w-60 bg-sidebar border-r border-border flex flex-col shrink-0 select-none overflow-hidden">
      {/* Sidebar Header */}
      <div className="h-9 px-3 border-b border-border/80 flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
        <span className="flex items-center gap-1.5">
          <Folder className="w-3.5 h-3.5 text-indigo-400" />
          Explorer
        </span>
        <button className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors" title="Create Function">
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-2 space-y-4">
        {/* Deployed Functions Section */}
        <div>
          <button 
            onClick={() => setExplorerOpen(!explorerOpen)}
            className="w-full px-3 py-1 flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
          >
            {explorerOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <span className="uppercase tracking-wider text-[10px]">Functions</span>
            <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-mono">
              {functionsList.length}
            </span>
          </button>

          {explorerOpen && (
            <div className="mt-1 space-y-0.5 px-2">
              {functionsList.map((f) => (
                <button
                  key={f.name}
                  onClick={() => onSelectFunction(f.name)}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-all ${
                    f.active 
                      ? 'bg-indigo-500/15 text-indigo-300 font-medium border border-indigo-500/30' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <FileCode className={`w-3.5 h-3.5 ${f.lang === 'javascript' ? 'text-amber-400' : 'text-blue-400'}`} />
                  <span className="truncate">{f.name}</span>
                  {f.active && <Check className="w-3 h-3 ml-auto text-indigo-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Template Catalog Section */}
        <div>
          <button 
            onClick={() => setTemplatesOpen(!templatesOpen)}
            className="w-full px-3 py-1 flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
          >
            {templatesOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <span className="uppercase tracking-wider text-[10px]">Templates Catalog</span>
            <Sparkles className="w-3 h-3 text-indigo-400 ml-auto" />
          </button>

          {templatesOpen && (
            <div className="mt-1.5 space-y-1 px-2">
              {Object.entries(currentTemplates).map(([key, tpl]) => {
                const Icon = tpl.icon
                const isSelected = preset === key
                return (
                  <div
                    key={key}
                    onClick={() => onSelectTemplate(key)}
                    className={`p-2 rounded-md border cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-slate-800/80 border-indigo-500/50 shadow-sm' 
                        : 'bg-slate-900/40 border-border/40 hover:border-slate-700 hover:bg-slate-800/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded ${isSelected ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className={`text-xs font-medium ${isSelected ? 'text-indigo-200' : 'text-slate-300'}`}>
                        {tpl.title}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      {tpl.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

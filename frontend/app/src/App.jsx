import { useState, useEffect, useCallback } from 'react'
import TitleBar from './components/layout/TitleBar'
import Sidebar, { FUNCTION_TEMPLATES } from './components/layout/Sidebar'
import StatusBar from './components/layout/StatusBar'
import StatsBar from './components/dashboard/StatsBar'
import EditorPane from './components/editor/EditorPane'
import DeployPanel from './components/panels/DeployPanel'
import Terminal from './components/terminal/Terminal'
import DbModal from './components/modals/DbModal'
import { AlertTriangle, Database, Zap, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeNavTab, setActiveNavTab] = useState('functions')
  const [dbModalOpen, setDbModalOpen] = useState(false)
  const [dismissDbBanner, setDismissDbBanner] = useState(false)

  // Function State
  const [lang, setLang] = useState('javascript')
  const [preset, setPreset] = useState('basic')
  const [activeFunctionName, setActiveFunctionName] = useState('hello-world')
  const [code, setCode] = useState(FUNCTION_TEMPLATES.javascript.basic.code)
  const [publicUrl, setPublicUrl] = useState('')
  const [deploymentCount, setDeploymentCount] = useState(18)

  // Cron State
  const [cronEnabled, setCronEnabled] = useState(false)
  const [cronExpr, setCronExpr] = useState('*/5 * * * *')

  // Terminal & WS State
  const [termLogs, setTermLogs] = useState(['[System] Mini Lambda Cloud Platform initialising...'])
  const [wsStatus, setWsStatus] = useState('connecting')
  const [deploying, setDeploying] = useState(false)

  const logToTerminal = useCallback((msg) => {
    const t = new Date().toLocaleTimeString('en-US', { hour12: false })
    setTermLogs((prev) => [...prev, `[${t}] ${msg}`])
  }, [])

  /* ---- Boot Auth Session ---- */
  useEffect(() => {
    async function boot() {
      try {
        let res = await fetch('/api/auth/me', { credentials: 'include' })
        if (!res.ok) {
          // Redirect to Google OAuth login consent screen
          window.location.href = '/api/auth/login'
          return
        }
        const userData = await res.json()
        setUser(userData)
        logToTerminal(`[Auth] Signed in as ${userData.email}`)
      } catch (err) {
        console.error('Boot error:', err)
        logToTerminal(`[Error] ${err.message}`)
      } finally {
        setLoading(false)
      }
    }
    boot()
  }, [logToTerminal])

  /* ---- WebSocket Live Logs Connection ---- */
  useEffect(() => {
    if (!user) return
    let ws
    let timer

    function connect() {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
      ws = new WebSocket(`${proto}//${window.location.host}/api/ws`)

      ws.onopen = () => {
        setWsStatus('live')
        logToTerminal('[WS] Connected — live logs stream active.')
      }

      ws.onmessage = (e) => {
        setTermLogs((prev) => [...prev, e.data])
      }

      ws.onerror = () => {
        setWsStatus('error')
        logToTerminal('[WS] Connection error.')
      }

      ws.onclose = () => {
        setWsStatus('connecting')
        timer = setTimeout(connect, 5000)
      }
    }

    connect()
    return () => {
      clearTimeout(timer)
      ws?.close()
    }
  }, [user, logToTerminal])

  /* ---- Deploy Function Action ---- */
  async function handleDeploy() {
    setDeploying(true)
    logToTerminal('Initiating deployment to Mini Lambda Control Plane...')
    try {
      const res = await fetch('/api/deploy', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user?.user_id || '',
          code_content: code,
          language: lang,
          cron_expression: cronEnabled ? cronExpr : '',
        }),
      })

      if (!res.ok) throw new Error('HTTP status: ' + res.status)

      const data = await res.json()
      const fullUrl = `${window.location.protocol}//${window.location.host}${data.public_url}`
      setPublicUrl(fullUrl)
      setDeploymentCount((prev) => prev + 1)
      logToTerminal('✅ Function deployed successfully!')
      logToTerminal(`🌐 Endpoint live at: ${fullUrl}`)
    } catch (err) {
      logToTerminal(`❌ Deployment failed: ${err.message}`)
      throw err
    } finally {
      setDeploying(false)
    }
  }

  /* ---- Template Selection ---- */
  const handleSelectTemplate = (presetKey) => {
    setPreset(presetKey)
    const tpl = FUNCTION_TEMPLATES[lang]?.[presetKey]
    if (tpl) {
      setCode(tpl.code)
      setActiveFunctionName(tpl.name)
      toast.info(`Switched template to ${tpl.title}`)
    }
  }

  /* ---- Language Selection ---- */
  const handleLangChange = (newLang) => {
    setLang(newLang)
    const tpl = FUNCTION_TEMPLATES[newLang]?.basic
    if (tpl) {
      setCode(tpl.code)
      setActiveFunctionName(tpl.name)
      setPreset('basic')
      toast.info(`Switched runtime to ${newLang === 'javascript' ? 'JavaScript (Goja)' : 'Python 3.10 Isolate'}`)
    }
  }

  /* ---- Select Existing Function ---- */
  const handleSelectFunction = (funcName) => {
    setActiveFunctionName(funcName)
    if (funcName === 'hello-python') {
      handleLangChange('python')
    } else {
      if (lang !== 'javascript') setLang('javascript')
      const tplKey = Object.keys(FUNCTION_TEMPLATES.javascript).find(
        (k) => FUNCTION_TEMPLATES.javascript[k].name === funcName
      ) || 'basic'
      setPreset(tplKey)
      setCode(FUNCTION_TEMPLATES.javascript[tplKey].code)
    }
  }

  /* ---- Logout Action ---- */
  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    window.location.reload()
  }

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-background text-slate-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-glow animate-pulse">
            <Zap className="w-6 h-6 text-white fill-white" />
          </div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-200 to-purple-300 bg-clip-text text-transparent">
            Mini Lambda
          </span>
        </div>
        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-400 font-mono">Initializing cloud environment...</p>
      </div>
    )
  }

  const hasDb = user?.has_db
  const fileName = lang === 'javascript' ? 'index.js' : 'main.py'

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-slate-100 overflow-hidden font-sans">
      {/* TitleBar Navigation Header */}
      <TitleBar
        user={user}
        wsStatus={wsStatus}
        activeTab={activeNavTab}
        onTabChange={setActiveNavTab}
        onOpenDbModal={() => setDbModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Database Warning Banner */}
      {!hasDb && !dismissDbBanner && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center justify-between text-xs text-amber-300">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>⚠ Personal Database Not Configured:</strong> Running in In-Memory Mock Mode. Deployments are transient.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDbModalOpen(true)}
              className="px-2.5 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[11px] font-semibold transition-colors flex items-center gap-1"
            >
              <Database className="w-3 h-3" />
              Configure Database
            </button>
            <button
              onClick={() => setDismissDbBanner(true)}
              className="text-amber-400/60 hover:text-amber-300 text-[11px]"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main IDE Layout Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          lang={lang}
          preset={preset}
          onSelectTemplate={handleSelectTemplate}
          activeFunctionName={activeFunctionName}
          onSelectFunction={handleSelectFunction}
        />

        {/* Center Main Work Area */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Dashboard Stats Metrics Bar */}
          <StatsBar deploymentCount={deploymentCount} />

          {/* Monaco Code Editor Pane */}
          <EditorPane
            lang={lang}
            code={code}
            onCodeChange={setCode}
            fileName={fileName}
            functionName={activeFunctionName}
            publicUrl={publicUrl}
          />
        </div>

        {/* Right Deployment Settings Panel */}
        <DeployPanel
          lang={lang}
          onLangChange={handleLangChange}
          deploying={deploying}
          publicUrl={publicUrl}
          cronEnabled={cronEnabled}
          cronExpr={cronExpr}
          onCronToggle={setCronEnabled}
          onCronChange={setCronExpr}
          onDeploy={handleDeploy}
        />
      </div>

      {/* Bottom Live Log Terminal */}
      <Terminal
        logs={termLogs}
        wsStatus={wsStatus}
        onClear={() => setTermLogs(['[System] Terminal output cleared.'])}
      />

      {/* Footer Status Bar */}
      <StatusBar user={user} wsStatus={wsStatus} hasDb={hasDb} />

      {/* Database Modal */}
      {dbModalOpen && (
        <DbModal
          onClose={() => setDbModalOpen(false)}
          onSuccess={(dbConnected) => setUser((prev) => ({ ...prev, has_db: dbConnected }))}
          logToTerminal={logToTerminal}
        />
      )}
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { 
  Zap, Search, BookOpen, Settings, LogOut, User, CreditCard, 
  Activity, Layers, Database, AlertTriangle, ShieldCheck
} from 'lucide-react'

export default function TitleBar({ user, wsStatus, activeTab, onTabChange, onOpenDbModal, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const email = user?.email || 'mock-user@nanolambda.dev'
  const initial = email[0]?.toUpperCase() || 'M'
  const hasDb = user?.has_db

  const navItems = [
    { id: 'functions', label: 'Functions', icon: Layers },
    { id: 'deployments', label: 'Deployments', icon: Zap },
    { id: 'logs', label: 'Logs', icon: Activity },
    { id: 'docs', label: 'Docs', icon: BookOpen },
  ]

  return (
    <header className="h-11 bg-panel border-b border-border flex items-center justify-between px-3 z-50 select-none">
      {/* Left Brand + Nav */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-accent flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <span className="font-extrabold text-sm tracking-tight bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-400 bg-clip-text text-transparent">
            Mini Lambda
          </span>
        </div>

        {/* Navigation items */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  isActive 
                    ? 'bg-accent/15 text-indigo-300 border border-accent/30 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Middle Command Bar Search */}
      <div className="hidden md:flex items-center gap-2 bg-background/60 border border-border/80 rounded-md px-3 py-1 text-slate-400 text-xs w-64 hover:border-slate-600 transition-colors cursor-pointer">
        <Search className="w-3.5 h-3.5 text-slate-500" />
        <span className="flex-1 text-slate-400">Search commands, functions...</span>
        <kbd className="text-[10px] bg-slate-800 border border-slate-700 rounded px-1.5 py-0.5 text-slate-400 font-mono">⌘P</kbd>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* DB Status Badge */}
        <button
          onClick={onOpenDbModal}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
            hasDb 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
          }`}
          title={hasDb ? "Postgres DB Connected" : "In-Memory Mode (Click to configure)"}
        >
          {hasDb ? (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          )}
          <span className="hidden sm:inline">{hasDb ? 'Postgres Live' : 'Mock Mode'}</span>
        </button>

        {/* Live WS Status Indicator */}
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium text-slate-400 bg-background/40 border border-border/50">
          <span 
            className={`w-2 h-2 rounded-full ${
              wsStatus === 'live' 
                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' 
                : wsStatus === 'connecting'
                ? 'bg-amber-400 animate-pulse'
                : 'bg-rose-400'
            }`} 
          />
          <span className="text-[11px] text-slate-300 capitalize">{wsStatus}</span>
        </div>

        {/* Settings button */}
        <button
          onClick={onOpenDbModal}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
          title="Database Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Dropdown Avatar */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shadow-md hover:ring-2 hover:ring-indigo-400/50 transition-all"
          >
            {initial}
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 glass-card rounded-lg p-1.5 z-50 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-2.5 py-2 border-b border-border/50">
                <p className="text-[11px] text-slate-400 font-medium">Signed in as</p>
                <p className="text-xs font-semibold text-slate-200 truncate">{email}</p>
              </div>

              <div className="py-1">
                <button className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800/60 rounded-md transition-colors">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Profile Settings</span>
                </button>
                <button className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800/60 rounded-md transition-colors">
                  <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                  <span>Billing & Usage</span>
                </button>
                <button onClick={onOpenDbModal} className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800/60 rounded-md transition-colors">
                  <Database className="w-3.5 h-3.5 text-slate-400" />
                  <span>Database Setup</span>
                </button>
              </div>

              <div className="pt-1 border-t border-border/50">
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

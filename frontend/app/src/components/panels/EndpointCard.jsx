import { Globe, Copy, ExternalLink, Share2, Check } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export default function EndpointCard({ publicUrl }) {
  const [copied, setCopied] = useState(false)

  if (!publicUrl) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl)
    setCopied(true)
    toast.success('Endpoint URL copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleOpen = () => {
    window.open(publicUrl, '_blank')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: 'Mini Lambda Endpoint', url: publicUrl })
    } else {
      handleCopy()
    }
  }

  return (
    <div className="p-3 rounded-xl glass-card border border-indigo-500/30 space-y-2.5 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-indigo-400" />
          Public Endpoint
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-medium">
          200 OK
        </span>
      </div>

      <div className="p-2 bg-slate-950/80 border border-border/80 rounded-lg font-mono text-xs text-indigo-200 break-all select-all">
        {publicUrl}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={handleCopy}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-medium transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>

        <button
          onClick={handleOpen}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-border text-xs font-medium transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-border text-xs font-medium transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>
      </div>
    </div>
  )
}

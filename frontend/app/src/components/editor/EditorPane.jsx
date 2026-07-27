import { useState } from 'react'
import Editor from '@monaco-editor/react'
import FunctionMeta from '../dashboard/FunctionMeta'
import { FileCode, X, Sparkles, Code2 } from 'lucide-react'

export default function EditorPane({ 
  lang, 
  code, 
  onCodeChange, 
  fileName, 
  functionName, 
  publicUrl 
}) {
  const [activeFile, setActiveFile] = useState('index.js')

  const files = [
    { id: 'index.js', name: lang === 'javascript' ? 'index.js' : 'main.py', icon: FileCode, active: true },
    { id: 'config.json', name: 'config.json', icon: FileCode, active: false },
    { id: 'cron.js', name: 'cron.js', icon: FileCode, active: false },
  ]

  const handleEditorMount = (editor, monaco) => {
    // Custom theme configuration if needed
    monaco.editor.defineTheme('nanolambda-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#18182A',
        'editor.lineHighlightBackground': '#222238',
        'editorLineNumber.foreground': '#4B5563',
        'editorLineNumber.activeForeground': '#A78BFA',
      }
    })
    monaco.editor.setTheme('nanolambda-dark')
  }

  return (
    <div className="flex-1 flex flex-col bg-[#18182A] overflow-hidden min-w-0">
      {/* Top Function Metadata Banner */}
      <FunctionMeta 
        functionName={functionName} 
        lang={lang} 
        publicUrl={publicUrl} 
      />

      {/* Editor Tabs */}
      <div className="h-9 bg-panel border-b border-border flex items-center shrink-0 overflow-x-auto select-none">
        <div className="flex items-center">
          {files.map((file) => (
            <div
              key={file.id}
              onClick={() => setActiveFile(file.id)}
              className={`h-9 px-3.5 flex items-center gap-2 border-r border-border text-xs cursor-pointer transition-colors relative ${
                activeFile === file.id
                  ? 'bg-[#18182A] text-slate-100 font-medium'
                  : 'bg-panel text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <FileCode className={`w-3.5 h-3.5 ${lang === 'javascript' ? 'text-amber-400' : 'text-blue-400'}`} />
              <span>{file.name}</span>
              {activeFile === file.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400" />
              )}
            </div>
          ))}
        </div>

        <div className="ml-auto px-3 flex items-center gap-2 text-xs text-slate-400">
          <span className="text-[11px] font-mono text-slate-500">Monaco IDE Engine</span>
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        </div>
      </div>

      {/* Monaco Code Editor */}
      <div className="flex-1 relative overflow-hidden">
        <Editor
          height="100%"
          language={lang === 'javascript' ? 'javascript' : 'python'}
          value={code}
          onChange={(val) => onCodeChange(val || '')}
          onMount={handleEditorMount}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            minimap: { enabled: true, scale: 0.75 },
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            roundedSelection: true,
            automaticLayout: true,
            padding: { top: 12, bottom: 12 },
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            formatOnPaste: true,
            tabSize: 2,
          }}
        />
      </div>
    </div>
  )
}

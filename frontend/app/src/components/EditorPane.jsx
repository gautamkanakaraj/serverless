import { useEffect, useRef, useCallback } from 'react'
import { TEMPLATES } from './Sidebar'
import './EditorPane.css'

export default function EditorPane({ lang, preset, code, onCodeChange, fileName }) {
  const editorRef = useRef(null)
  const lineNumRef = useRef(null)

  // Load template when lang/preset changes
  useEffect(() => {
    const tpl = TEMPLATES[lang]?.[preset] || ''
    onCodeChange(tpl)
  }, [lang, preset]) // eslint-disable-line

  const updateLines = useCallback(() => {
    if (!editorRef.current || !lineNumRef.current) return
    const lines = editorRef.current.value.split('\n').length
    const count = Math.max(lines, 20)
    lineNumRef.current.textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n')
  }, [])

  useEffect(() => {
    updateLines()
  }, [code, updateLines])

  function handleKeyDown(e) {
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = editorRef.current
      const s = el.selectionStart
      const val = el.value
      el.value = val.slice(0, s) + '  ' + val.slice(s)
      el.selectionStart = el.selectionEnd = s + 2
      onCodeChange(el.value)
      updateLines()
    }
  }

  function handleScroll() {
    if (lineNumRef.current && editorRef.current)
      lineNumRef.current.scrollTop = editorRef.current.scrollTop
  }

  const tabIcon = lang === 'javascript' ? '🟨' : '🐍'

  return (
    <div className="editor-pane">
      {/* Tab bar */}
      <div className="tab-bar">
        <div className="tab active">
          <span className="tab-icon">{tabIcon}</span>
          <span className="tab-name">{fileName}</span>
          <span className="tab-dot">●</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="bc-segment">workspace</span>
        <span className="bc-sep">›</span>
        <span className="bc-segment">functions</span>
        <span className="bc-sep">›</span>
        <span className="bc-segment active">{fileName}</span>
      </div>

      {/* Editor area */}
      <div className="editor-area">
        <pre className="line-numbers" ref={lineNumRef} aria-hidden="true">1</pre>
        <textarea
          ref={editorRef}
          className="code-editor"
          value={code}
          onChange={e => { onCodeChange(e.target.value); updateLines() }}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="// Write your serverless function here…"
        />
      </div>
    </div>
  )
}

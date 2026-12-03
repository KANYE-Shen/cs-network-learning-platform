import { toolbarGlass, useHyalite } from '../glass/useHyalite'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { search, type SearchHit } from '../../content/registry'
import { useSidebar } from '../../hooks/useSidebar'

export default function TopBar({ theme, onToggleTheme }: { theme: string; onToggleTheme: () => void }) {
  const header = useRef<HTMLElement>(null)
  useHyalite(header, toolbarGlass)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [hits, setHits] = useState<SearchHit[]>([])
  const [cursor, setCursor] = useState(0)
  const navigate = useNavigate()
  const boxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setHits(q.trim() ? search(q) : [])
    setCursor(0)
  }, [q])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const go = (h: SearchHit) => {
    navigate(h.path)
    setOpen(false)
    setQ('')
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!hits.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (c + 1) % hits.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (c - 1 + hits.length) % hits.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(hits[cursor])
    }
  }

  return (
    <header ref={header}
      className="no-print sticky top-0 z-30 h-14 glass top-toolbar"
    >
      <button
        onClick={() => useSidebar.getState().setOpen(true)}
        className="lg:hidden btn-ghost !px-2 !py-1.5"
        title="打开目录"
      >
        ☰
      </button>
      <div ref={boxRef} className="relative flex-1 max-w-xl">
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="搜索知识点、题目、协议名…"
          className="search-input w-full px-3.5 py-1.5 text-sm outline-none transition"
          style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
        />
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs muted pointer-events-none hidden sm:block">
          <span className="kbd">⌘K</span>
        </span>
        {open && hits.length > 0 && (
          <div
            className="absolute top-full left-0 right-0 mt-1.5 search-results overflow-hidden z-50 max-h-[70vh] overflow-y-auto"
          >
            {hits.map((h, i) => (
              <button
                key={h.kind + h.id + i}
                onMouseEnter={() => setCursor(i)}
                onClick={() => go(h)}
                className={`w-full text-left px-3 py-2 border-b last:border-0 transition ${
                  i === cursor ? 'bg-[var(--surface-2)]' : ''
                }`}
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="text-sm flex items-center gap-2">
                  <span className="chip text-xs py-0 px-1 shrink-0">
                    {h.kind === 'question' ? '题' : '知'}
                  </span>
                  <span className="truncate">{h.title}</span>
                </div>
                <div className="text-xs muted mt-0.5 truncate pl-1">{h.subtitle}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 ml-auto">
        <button onClick={onToggleTheme} className="btn-ghost !px-2 text-xs" aria-label={theme === 'dark' ? '切换浅色主题' : '切换深色主题'} title={theme === 'dark' ? '切换浅色主题' : '切换深色主题'}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {theme === 'dark' ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></> : <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>}
          </svg>
        </button>
      </div>
    </header>
  )
}

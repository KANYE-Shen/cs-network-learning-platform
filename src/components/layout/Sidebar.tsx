import { sidebarGlass, useHyalite } from '../glass/useHyalite'
import { useTreePill } from './useTreePill'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { chapters, knowledgeById } from '../../content/registry'
import { db } from '../../db/studyDB'
import { useSidebar } from '../../hooks/useSidebar'
import { useReadIds, useResumePoint } from '../../hooks/useStudyNavigation'

export function ReadCheck() {
  return <svg className="read-check" aria-label="已学" role="img" width="16" height="16" viewBox="0 0 16 16"><path d="m2 8 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
}
function Chevron({ expanded }: { expanded: boolean }) {
  return <svg className={expanded ? 'chevron expanded' : 'chevron'} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4" stroke="currentColor" fill="none" strokeWidth="1.5"/></svg>
}

export default function Sidebar() {
  const { open, setOpen } = useSidebar()
  const { pathname } = useLocation()
  const [, , routeChapter, pointId] = pathname.split('/')
  const routeSection = knowledgeById.get(pointId)?.sectionId
  const [chapter, setChapter] = useState(routeChapter)
  const [section, setSection] = useState(routeSection)
  const tree = useRef<HTMLElement>(null)
  const aside = useRef<HTMLElement>(null)
  useHyalite(aside, sidebarGlass)
  const pill = useTreePill(tree, pathname, chapter, section, open)
  const resume = useResumePoint()
  const read = useReadIds()
  const counts = useLiveQuery(() => Promise.all([db.mistakes.count(), db.favorites.count()]), [], [0, 0])
  useLayoutEffect(() => {
    setChapter(routeChapter)
    setSection(routeSection)
  }, [pathname, routeChapter, routeSection])
  useLayoutEffect(() => {
    tree.current?.querySelector('[aria-current="page"]')?.scrollIntoView?.({ block: 'center' })
  }, [chapter, section, pathname, open])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', close)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', close); document.body.style.overflow = previous }
  }, [open, setOpen])
  const progress = (points: { id: string }[]) => `${points.filter(p => read.has(p.id)).length}/${points.length}`
  const close = () => setOpen(false)
  return <>
    {open && <button className="drawer-shade" aria-label="关闭目录" onClick={close}/>}
    <aside ref={aside} className={'glass course-sidebar no-print' + (open ? ' drawer-open' : '')}>
      <header className="side-head">
        <div className="flex justify-between items-center"><Link to="/" className="brand-name" onClick={close}>计算机网络</Link>
          <button className="lg:hidden btn-ghost" onClick={close} aria-label="关闭目录">×</button></div>
        <Link className="resume-link" to={resume.path} onClick={close}><small>{resume.label}</small><strong>{resume.point.id.slice(1)} {resume.point.title}</strong></Link>
      </header>
      <nav className="course-tree" aria-label="课程目录" ref={tree}>
        <div className="tree-pill" ref={pill} aria-hidden="true" />
        {chapters.map(ch => <div key={ch.id}>
          <button className="tree-row chapter-row" aria-current={pathname === `/chapter/${ch.id}` ? 'page' : undefined} aria-expanded={chapter === ch.id} onClick={() => { setChapter(chapter === ch.id ? '' : ch.id); setSection(undefined) }}>
            <Chevron expanded={chapter === ch.id}/>{ch.title}<small>{progress(ch.sections.flatMap(s => s.subsections.flatMap(sub => sub.knowledge)))}</small>
          </button>
          {chapter === ch.id && <>{ch.sections.map(s => {
            const points = s.subsections.flatMap(sub => sub.knowledge)
            return <div key={s.id}><button className="tree-row section-row" aria-expanded={section === s.id} onClick={() => setSection(section === s.id ? undefined : s.id)}>
              <Chevron expanded={section === s.id}/>{s.title}<small>{progress(points)}</small></button>
              {section === s.id && points.map(k => <NavLink key={k.id} className="tree-row point-row" to={`/chapter/${ch.id}/${k.id}`} onClick={close}>
                <span className="point-number">{k.id.slice(1)}</span><span>{k.title}</span>{read.has(k.id) && <ReadCheck/>}</NavLink>)}</div>
          })}<NavLink className="tree-row section-row" to={`/chapter/${ch.id}/summary`} onClick={close}>本章总结</NavLink></>}
        </div>)}
      </nav>
      <nav className="side-tools" aria-label="学习工具">{[['questions','题库'],['mistakes',`错题 ${counts[0]}`],['favorites',`收藏 ${counts[1]}`],['compare','对比'],['progress','进度'],['backup','备份']].map(([url,label]) =>
        <NavLink key={url} to={'/'+url} onClick={close}>{label}</NavLink>)}</nav>
    </aside>
  </>
}

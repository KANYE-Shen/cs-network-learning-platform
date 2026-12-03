import { useEffect, useMemo, useRef } from 'react'
import { toolbarGlass, useHyalite } from '../components/glass/useHyalite'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, markRecent, setProgress } from '../db/studyDB'
import {
  chapterById, flatKnowledge, getNavNeighbors, knowledgeById, questionsForKnowledge, questionById, demoById, comparisonById,
} from '../content/registry'
import { ContentRenderer } from '../components/content/ContentRenderer'
import Breadcrumb from '../components/layout/Breadcrumb'
import Pager from '../components/layout/Pager'
import { ReadCheck } from '../components/layout/Sidebar'
import { useReadIds } from '../hooks/useStudyNavigation'
import InsightPanel from '../components/content/InsightPanel'
import SourceBadges from '../components/content/SourceBadges'
import { DemoHost } from '../components/demos/DemoHost'
import { FigureHost } from '../components/figures/FigureHost'
import QuestionCard from '../components/questions/QuestionCard'
import { QUESTION_TYPE_LABEL, DIFFICULTY_LABEL } from '../components/questions/labels'
import { learningBriefs, subsectionFigures } from '../content/learning'

import { studyRoutes } from '../content/studyRoutes'

export default function ChapterPage() {
  const { chapterId = 'ch1', knowledgeId } = useParams()
  const navigate = useNavigate()
  const chapter = chapterById.get(chapterId)
  const k = knowledgeId && knowledgeId !== 'summary' ? knowledgeById.get(knowledgeId) : undefined
  const bar = useRef<HTMLElement>(null)
  useHyalite(bar, toolbarGlass, Boolean(chapter && k))
  const isSummary = knowledgeId === 'summary'

  const demoRegistry = useMemo(() => demoById, [])

  useEffect(() => {
    if (k) {
      markRecent({ kind: 'knowledge', id: k.id, title: k.title })
    } else if (isSummary && chapter) {
      markRecent({ kind: 'summary', id: chapter.summary.id, title: `${chapter.title} 章节总结` })
    }
  }, [k?.id, isSummary, chapter?.id])

  const read = useReadIds()
  const isRead = useLiveQuery(async () => {
    if (!k) return false
    const p = await db.progress.get(k.id)
    return !!p?.read
  }, [k?.id])

  if (!chapter) {
    return <div className="card p-6">未找到该章节。</div>
  }

  // ---------------- 章节总结页 ----------------
  if (isSummary) {
    const s = chapter.summary
    const sections: { key: keyof typeof s; title: string }[] = [
      { key: 'framework', title: '一、本章知识框架' },
      { key: 'background', title: '二、技术提出的背景' },
      { key: 'mechanisms', title: '三、核心协议与工作机制' },
      { key: 'formulas', title: '四、重点公式与变量' },
      { key: 'examPoints', title: '五、复习重点与典型题型' },
      { key: 'confusions', title: '六、易混知识辨析' },
      { key: 'misconceptions', title: '七、常见错误理解与纠正' },
      { key: 'connections', title: '八、与其他章节的联系' },
      { key: 'mnemonics', title: '九、记忆口诀与复习建议' },
    ]
    const relatedQuestions = (s.questionIds ?? []).map((id) => questionById.get(id)).filter(Boolean)

    return (
      <div className="reader space-y-6">
        <Breadcrumb items={[{ label: chapter.title, to: `/chapter/${chapter.id}` }, { label: '章节总结' }]} />
        <header className="chapter-heading">
          <div className="text-xs chip mb-3">章节总结</div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{s.title}</h1>
          <p className="muted mt-2 text-sm leading-relaxed">{chapter.intro}</p>
        </header>

        {sections.map((sec) => {
          const blocks = s[sec.key] as any
          if (!blocks || !Array.isArray(blocks) || blocks.length === 0) return null
          return (
            <section key={sec.key} className="summary-section">
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                
                {sec.title}
              </h2>
              <ContentRenderer blocks={blocks} onNavigate={(id) => navigate(resolveNav(id))} demoRegistry={demoRegistry} />
            </section>
          )
        })}

        {relatedQuestions.length > 0 && (
          <section className="summary-section">
            <h2 className="text-lg font-semibold mb-3">本章配套练习</h2>
            <div className="space-y-4">
              {relatedQuestions.map((q) => q && <QuestionCard key={q.id} question={q} />)}
            </div>
          </section>
        )}

        <Pager id={s.id} />
      </div>
    )
  }

  if (!k) {
    const points = chapter.sections.flatMap(sec => sec.subsections.flatMap(sub => sub.knowledge))
    const next = points.find(point => !read.has(point.id))
    const anyRead = points.some(point => read.has(point.id))
    const summaryPath = `/chapter/${chapter.id}/summary`
    return <div className="reader space-y-6">
      <Breadcrumb items={[{ label: chapter.title }]} />
      <header><h1>{chapter.title}</h1><p className="mt-3 muted">{chapter.intro}</p></header>
      <Link className="btn-primary" to={next ? `/chapter/${chapter.id}/${next.id}` : summaryPath}>
        {next ? anyRead ? `继续：${next.id.slice(1)} ${next.title}` : `从 ${next.id.slice(1)} 开始` : '复习本章总结'}
      </Link>
      <h2>按顺序学习</h2>
      {chapter.sections.map(sec => {
        const items = sec.subsections.flatMap(sub => sub.knowledge)
        return <section key={sec.id}><h3 className="section-heading">{sec.title}<small>{items.filter(p => read.has(p.id)).length}/{items.length} 已学</small></h3>
          {items.map(p => <Link key={p.id} className="syllabus-row" to={`/chapter/${chapter.id}/${p.id}`}><span className="point-number">{p.id.slice(1)}</span>{p.title}{read.has(p.id) && <ReadCheck/>}</Link>)}
        </section>
      })}
      <Link to={summaryPath} className="btn-outline">本章总结</Link>
      <details className="review-routes"><summary>只想复习重点？先练这三类题</summary>
        <ol>{studyRoutes[chapter.id]?.map(([id, task]) => <li key={id}><Link to={`/chapter/${chapter.id}/${id}`}>{task}</Link></li>)}</ol>
      </details>
    </div>
  }

  // ---------------- 知识点页 ----------------
  const kFlat = flatKnowledge.find((x) => x.id === k.id)!
  const relatedQs = questionsForKnowledge(k.id)
  const demos = (k.demoIds ?? []).map((id) => demoById.get(id)).filter(Boolean)
  const figureEntry = subsectionFigures[kFlat.subsectionId]
  const brief = learningBriefs[k.id] ?? []
  const related = (k.related ?? []).map((id) => knowledgeById.get(id)).filter(Boolean)

  const { prev, next } = getNavNeighbors(k.id)
  return <div className="reader lesson">
    <nav ref={bar} className="glass lesson-bar no-print" aria-label="阅读控制">
      <strong>{k.id.slice(1)} {k.title}</strong>
      <button aria-pressed={isRead ?? false} onClick={() => setProgress(k.id, !isRead)}>{isRead ? '已学完' : '标记为已学完'}</button>
      {prev && <Link aria-label="上一节" to={prev.path}>←</Link>}{next && <Link aria-label="下一节" to={next.path}>→</Link>}
    </nav>
    <Breadcrumb items={[{ label: chapter.title, to: `/chapter/${chapter.id}` }, { label: kFlat.sectionTitle }]} />
    <header><h1>{k.title}</h1>
      <div className="lesson-meta"><span>PPT 第 {kFlat.slides.join('、')} 页</span>{k.tags?.slice(0,3).map(tag => <span className="chip" key={tag}>{tag}</span>)}</div>
      {k.en && <p className="text-sm muted">{k.en}</p>}
    </header>
    <section className="learning-path"><h2>快速学习</h2>
      <ol>{brief.map((item,i) => <li key={i}><ContentRenderer blocks={[{ type:'p', text:item }]}/></li>)}</ol>
    </section>
    {figureEntry && <section><p className="learning-figure-context">{figureEntry.contextByKnowledge[k.id]}</p>
      <FigureHost figureId={figureEntry.figureId}/></section>}
    <section className="full-lesson"><h2>完整讲解</h2>
      {k.insight && <InsightPanel insight={k.insight}/>}
      <ContentRenderer blocks={k.blocks} onNavigate={id => navigate(resolveNav(id))} demoRegistry={demoRegistry}/>
    </section>
    {demos.length > 0 && <section><h2>交互式演示</h2>{demos.map(d => d && <DemoHost key={d.id} demoId={d.id}/>)}</section>}
    {relatedQs.length > 0 && <section className="space-y-4"><h2>配套练习</h2>{relatedQs.map(q => <QuestionCard key={q.id} question={q}/>)}</section>}
    {related.length > 0 && <section><h2>相关知识点</h2>{related.map(r => r && <Link className="syllabus-row" key={r.id} to={`/chapter/${r.chapterId}/${r.id}`}>{r.title}</Link>)}</section>}
    <details className="source-details"><summary>来源 · {chapter.pptFile}</summary><SourceBadges sources={k.sources}/></details>
    <Pager id={k.id}/>
  </div>
}

/** 解析内部引用 ID → 路由路径 */
export function resolveNav(id: string): string {
  if (comparisonById.has(id)) return `/compare/${id}`
  if (demoById.has(id)) return `/demo/${id}`
  if (questionById.has(id)) return `/question/${id}`
  const k = knowledgeById.get(id)
  if (k) return `/chapter/${k.chapterId}/${k.id}`
  return `/`
}

import type { InsightSet } from '../../types/content'
import { ContentRenderer } from './ContentRenderer'

const TABS = [
  { key: 'why', label: '为什么需要' },
  { key: 'coreIdea', label: '核心设计思路' },
  { key: 'mechanism', label: '内部工作机制' },
  { key: 'comparison', label: '对比与局限' },
] as const

export default function InsightPanel({ insight }: { insight: InsightSet }) {
  const available = TABS.filter((t) => insight[t.key])
  if (available.length === 0) return null

  return (
    <section className="my-5">
      <div className="space-y-4">
        {available.map((t) => (
          <div key={t.key} className="grid sm:grid-cols-[104px_1fr] gap-2 sm:gap-3">
            <div className="text-xs font-semibold text-brand pt-0.5">{t.label}</div>
            <div className="text-base">
              <ContentRenderer blocks={[{ type: 'p', text: insight[t.key]! }]} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

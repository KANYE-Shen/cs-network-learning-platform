import { useLiveQuery } from 'dexie-react-hooks'
import { knowledgeById } from '../content/registry'
import { db } from '../db/studyDB'

export function useResumePoint() {
  const recent = useLiveQuery(() => db.recent.orderBy('at').reverse()
    .filter(row => row.kind === 'knowledge' && knowledgeById.has(row.id)).first(), [])
  const point = knowledgeById.get(recent?.id ?? 'k1.1.1')!
  return { point, path: `/chapter/${point.chapterId}/${point.id}`, label: recent ? '继续学习' : '开始学习' }
}

export function useReadIds() {
  return useLiveQuery(async () => new Set((await db.progress.toArray())
    .filter(row => row.read).map(row => row.knowledgeId)), [], new Set<string>())
}

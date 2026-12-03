import { useLayoutEffect, useRef, type RefObject } from 'react'
import { SPRING_EASING, SPRING_MS } from '../../lib/spring'

export function useTreePill(tree: RefObject<HTMLElement>, path: string, chapter?: string, section?: string, open?: boolean) {
  const pill = useRef<HTMLDivElement>(null)
  const last = useRef<{ path: string; top: number; height: number }>()
  useLayoutEffect(() => {
    const container = tree.current
    const indicator = pill.current
    if (!container || !indicator) return
    const row = container.querySelector<HTMLElement>('[aria-current="page"]')
    if (!row || !row.offsetHeight) {
      indicator.style.opacity = '0'
      return
    }
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const place = (allowSpring: boolean) => {
      const top = row.offsetTop
      const height = row.offsetHeight
      const previous = last.current
      if (previous?.top === top && previous.height === height && previous.path === path && indicator.style.opacity === '1') return
      // Sample the displayed pose before cancelling so rapid clicks stay continuous.
      const style = getComputedStyle(indicator)
      const from = { transform: style.transform, height: style.height }
      const to = { transform: `translateY(${top}px)`, height: height + 'px' }
      indicator.getAnimations?.().forEach(animation => animation.cancel())
      Object.assign(indicator.style, to, { opacity: '1' })
      if (allowSpring && previous && previous.path !== path && !motion?.matches) {
        indicator.animate?.([from, to], { duration: SPRING_MS, easing: SPRING_EASING, fill: 'forwards' })
      }
      last.current = { path, top, height }
    }
    place(true)
    const snap = () => place(false)
    const stopMotion = () => { if (motion?.matches) indicator.getAnimations?.().forEach(a => a.cancel()) }
    motion?.addEventListener('change', stopMotion)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(snap)
    observer?.observe(row)
    observer?.observe(container)
    for (const group of container.children) if (group !== indicator) observer?.observe(group)
    return () => {
      observer?.disconnect()
      motion?.removeEventListener('change', stopMotion)
    }
  }, [tree, path, chapter, section, open])
  return pill
}

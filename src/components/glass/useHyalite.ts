import { useEffect, type RefObject } from 'react'
import type { HyaliteOptions } from '../../vendor/hyalite'
import '../../vendor/hyalite.js'

export const sidebarGlass = { materialize: 260 }
// The 50% tint protects the controls. A lighter blur keeps passing 16px strokes visible at the bevel.
export const toolbarGlass = { bevel: 20, thickness: 40, slope: 0.9, dispersion: 0, blur: 1.5, sat: 1, smooth: 0 }

export function useHyalite(ref: RefObject<HTMLElement>, opts?: HyaliteOptions, visible = true) {
  useEffect(() => {
    const element = ref.current
    const glass = window.Hyalite
    if (!visible || !element || !glass?.supported() || typeof ResizeObserver === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    glass.attach(element, reduced && opts?.materialize ? { ...opts, materialize: 0 } : opts)
    return () => glass.detach(element)
  }, [ref, opts, visible])
}

// One delegated listener also covers glass controls mounted after navigation.
export function useGlassHighlight() {
  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let frame = 0
    let latest: PointerEvent
    function paint() {
      frame = 0
      const target = latest.target
      const glass = target instanceof Element ? target.closest<HTMLElement>('.glass') : null
      if (!glass) return
      const rect = glass.getBoundingClientRect()
      glass.style.setProperty('--mx', (latest.clientX - rect.left) + 'px')
      glass.style.setProperty('--my', (latest.clientY - rect.top) + 'px')
    }
    function move(event: PointerEvent) {
      if (motion?.matches) return
      latest = event
      if (!frame) frame = requestAnimationFrame(paint)
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => {
      document.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])
}

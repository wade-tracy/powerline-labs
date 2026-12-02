import type { Ref } from 'vue'

interface ScrollFillOptions {
  /** How full the element gets once its scroll range is complete, 0 to 100. */
  max?: number
  /**
   * Where the fill starts.
   * 'enter': when the element's top reaches 80% of the way down the viewport.
   * 'initial': from wherever the element sits when the page is at the top, for elements visible on load.
   */
  anchor?: 'enter' | 'initial'
}

/** Distance the page scrolls, as a fraction of the viewport height, to take an element from empty to full. */
const SPAN = 0.45
const ENTER_AT = 0.8

/**
 * Drives the `--fill` custom property on an element from 0% to `max`% as the page scrolls past it.
 * ScrollFill.vue turns that property into the wireframe-to-color reveal.
 * People who ask for reduced motion get the finished state with no animation.
 */
export function useScrollFill(target: Ref<HTMLElement | null>, options: ScrollFillOptions = {}) {
  const max = options.max ?? 100
  const anchor = options.anchor ?? 'enter'
  let frame = 0
  let startTop: number | null = null

  function apply(progress: number) {
    const el = target.value
    if (!el) return
    const fill = Math.round(progress * max * 10) / 10
    el.style.setProperty('--fill', `${fill}%`)
  }

  function update() {
    frame = 0
    const el = target.value
    if (!el) return
    const viewport = window.innerHeight
    const top = el.getBoundingClientRect().top
    if (startTop === null) {
      const enterAt = viewport * ENTER_AT
      startTop = anchor === 'initial' ? Math.min(top + window.scrollY, enterAt) : enterAt
    }
    const progress = (startTop - top) / (viewport * SPAN)
    apply(Math.max(0, Math.min(1, progress)))
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  function onResize() {
    startTop = null
    schedule()
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(1)
      return
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
  })

  onBeforeUnmount(() => {
    if (frame) cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', onResize)
  })
}

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'
import Lenis, { type ScrollToOptions } from 'lenis'
import { gsap, MOTION_QUERIES, ScrollTrigger } from '@/lib/gsap'

interface SmoothScrollContextValue {
  scrollTo: (target: number | string | HTMLElement, options?: ScrollToOptions) => void
  stop: () => void
  start: () => void
  refreshScroll: () => void
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null)

export function SmoothScrollProvider({
  children,
  enabled = true,
}: {
  children: ReactNode
  enabled?: boolean
}) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOTION_QUERIES.reduceMotion)

    let lenis: Lenis | null = null
    let unsubscribeScroll: (() => void) | undefined
    let tickerCallback: ((time: number) => void) | undefined

    const teardown = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback)
        tickerCallback = undefined
      }
      if (unsubscribeScroll) {
        unsubscribeScroll()
        unsubscribeScroll = undefined
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
      lenisRef.current = null
    }

    const setup = () => {
      teardown()

      if (!enabled || mediaQuery.matches) {
        return
      }

      lenis = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        autoResize: true,
      })

      lenisRef.current = lenis

      // Synchronize Lenis scroll updates with ScrollTrigger measurements.
      unsubscribeScroll = lenis.on('scroll', ScrollTrigger.update)

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
    }

    setup()

    const onMotionChange = () => {
      setup()
      ScrollTrigger.refresh()
    }

    mediaQuery.addEventListener('change', onMotionChange)

    return () => {
      mediaQuery.removeEventListener('change', onMotionChange)
      teardown()
    }
  }, [enabled])

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, options?: ScrollToOptions) => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(target, options)
        return
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, left: 0, behavior: 'instant' as ScrollBehavior })
        return
      }

      const el =
        typeof target === 'string'
          ? document.querySelector<HTMLElement>(target)
          : target

      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
      }
    },
    [],
  )

  const stop = useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const refreshScroll = useCallback(() => {
    lenisRef.current?.resize()
    ScrollTrigger.refresh()
  }, [])

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start, refreshScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext)
  if (!context) {
    throw new Error('useSmoothScroll must be used within a SmoothScrollProvider')
  }
  return context
}

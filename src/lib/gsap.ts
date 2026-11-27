import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Register GSAP plugins once at module load for consistent tree-shaking & lifecycle behavior.
gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({
  duration: 0.75,
  ease: 'power3.out',
})

export const MOTION_QUERIES = {
  isDesktop: '(min-width: 769px)',
  isMobile: '(max-width: 768px)',
  navDesktop: '(min-width: 961px)',
  navMobile: '(max-width: 960px)',
  reduceMotion: '(prefers-reduced-motion: reduce)',
  canHover: '(hover: hover) and (pointer: fine)',
} as const

export { gsap, ScrollTrigger, useGSAP }

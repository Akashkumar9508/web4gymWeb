import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '@/config/site-config'
import { gsap, MOTION_QUERIES, useGSAP } from '@/lib/gsap'
import { useSmoothScroll } from '@/lib/smooth-scroll'

interface FaqAccordionProps {
  sectionClassName?: string
  tag?: string
  heading?: string
  emphasis?: string
  copy?: string
}

export function FaqAccordion({
  sectionClassName = 'faq-section section-light',
  tag = 'Membership FAQ',
  heading = 'Common',
  emphasis = 'questions.',
  copy = 'Quick sample answers covering trial passes, plan flexibility, and beginner onboarding.',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const listRef = useRef<HTMLDivElement>(null)
  const { refreshScroll } = useSmoothScroll()

  useEffect(() => {
    refreshScroll()
  }, [openIndex, refreshScroll])

  useGSAP(
    () => {
      if (openIndex === null || !listRef.current) return
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      if (reduceMotion) return

      const panel = listRef.current.querySelector<HTMLElement>(`#faq-panel-${openIndex} p`)
      if (panel) {
        gsap.fromTo(
          panel,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' },
        )
      }
    },
    { scope: listRef, dependencies: [openIndex], revertOnUpdate: true },
  )

  return (
    <section className={sectionClassName}>
      <div className="section-heading">
        <div>
          <div className="section-tag">{tag}</div>
          <h2>
            {heading} <em>{emphasis}</em>
          </h2>
        </div>
        <p>{copy}</p>
      </div>

      <div className="faq-list" ref={listRef}>
        {siteConfig.faqs.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <article
              key={item.question}
              className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
            >
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="faq-trigger-meta">
                  <span className="faq-category">{item.category}</span>
                  <span className="faq-question">{item.question}</span>
                </span>
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </button>
              {isOpen && (
                <div id={`faq-panel-${index}`} className="faq-panel" role="region">
                  <p>{item.answer}</p>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

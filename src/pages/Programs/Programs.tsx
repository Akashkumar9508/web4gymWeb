import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState } from '@/components/data-state'
import { FaqAccordion } from '@/components/faq-accordion'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { animateFilteredItems } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { plansService } from '@/services/plansService'
import { programsService } from '@/services/programsService'

const DIFFICULTY_FILTERS = ['All', 'Beginner', 'Intermediate', 'All Levels'] as const

export default function Programs() {
  const { config } = useSiteConfig()
  usePageMeta(
    config.pageMeta.programs.title,
    config.pageMeta.programs.description,
    config.seo.keywords,
  )

  const [difficulty, setDifficulty] = useState<string>('All')
  const [hasFiltered, setHasFiltered] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const { refreshScroll } = useSmoothScroll()

  const { data, loading, error, reload } = useAsyncData(async () => {
    const [programs, memberships] = await Promise.all([
      programsService.getAll(),
      plansService.getAll(),
    ])
    return { programs, memberships }
  }, [])

  const visiblePrograms = useMemo(() => {
    if (!data?.programs) return []
    return difficulty === 'All'
      ? data.programs
      : data.programs.filter((prog) => prog.difficultyLevel === difficulty)
  }, [data, difficulty])

  useGSAP(
    () => {
      if (!hasFiltered || loading) return
      const mmFilter = animateFilteredItems(gridRef.current, '.program-card')
      refreshScroll()
      return () => {
        mmFilter?.revert()
      }
    },
    { scope: gridRef, dependencies: [difficulty, hasFiltered, loading], revertOnUpdate: true },
  )

  function handleDifficultySelect(level: string) {
    setHasFiltered(true)
    setDifficulty(level)
  }

  return (
    <RouteLayout ready={!loading} animationKey={loading ? 'loading' : 'loaded'}>
      <RouteHero
        eyebrow="Choose your path"
        title="Train with"
        emphasis="purpose."
        copy="Explore structured tracks across weight training, weight loss, muscle building, CrossFit, personal coaching, and group workouts."
        image={config.images.programsHero}
      />

      {loading && <LoadingState label="Loading training programs..." />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <>
          <section className="equipment-catalog section-dark">
            <div className="section-heading">
              <div>
                <div className="section-tag">01 / Programs directory</div>
                <h2>
                  Training <em>programs.</em>
                </h2>
              </div>
              <p>Select any training track to inspect objectives, target audience, approach, and coach pairings.</p>
            </div>

            <div className="equipment-toolbar">
              <div className="filters" role="group" aria-label="Filter programs by difficulty">
                {DIFFICULTY_FILTERS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={difficulty === level}
                    className={difficulty === level ? 'filter-active' : ''}
                    onClick={() => handleDifficultySelect(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="equipment-count">
                Showing {visiblePrograms.length} of {data.programs.length} programs
              </p>
            </div>

            {visiblePrograms.length === 0 ? (
              <EmptyState
                title="No programs match this difficulty filter"
                description="Reset the difficulty filter to browse all available training tracks."
                actionLabel="Show all programs"
                onAction={() => handleDifficultySelect('All')}
              />
            ) : (
              <div className="equipment-grid" ref={gridRef}>
                {visiblePrograms.map((program) => (
                  <article className="equipment-card program-card" key={program.id}>
                    <Link to={`/programs/${program.slug}`} className="equipment-card-media">
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="equipment-card-body">
                      <div className="equipment-card-head">
                        <span className="equipment-zone">{program.difficultyLevel}</span>
                        <span className="equipment-qty">{program.duration}</span>
                      </div>
                      <h3>{program.name}</h3>
                      <p>{program.shortDescription}</p>
                    </div>
                    <div className="equipment-card-footer">
                      <Link className="button button-primary button-sm" to={`/programs/${program.slug}`}>
                        View Program <span>↗</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="memberships" className="memberships section-brand">
            <div className="section-heading">
              <div>
                <div className="section-tag">02 / Sample memberships</div>
                <h2>
                  Simple <em>plans.</em>
                </h2>
              </div>
              <p>Compare Basic, Standard, and Premium membership tiers paired with our programs.</p>
            </div>
            <div className="program-list">
              {data.memberships.map((plan, index) => (
                <Link key={plan.id} to={`/plans/${plan.slug}`}>
                  <article>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>
                        {plan.name} — {plan.price}
                      </h3>
                      <p>{plan.shortDescription}</p>
                    </div>
                    <b>↗</b>
                  </article>
                </Link>
              ))}
            </div>
            <div className="memberships-footer">
              <p className="memberships-note">
                View billing options and a complete side-by-side plan matrix.
              </p>
              <Link className="button button-dark" to="/plans">
                Compare all plans <span>↗</span>
              </Link>
            </div>
          </section>

          <FaqAccordion
            sectionClassName="faq-section section-light"
            tag="03 / Membership FAQ"
            heading="Clear answers"
            emphasis="before you join."
            copy="Sample trial, beginner onboarding, and membership flexibility questions."
          />

          <section className="intro section-light section-light--alt">
            <div className="section-tag">04 / Start here</div>
            <div className="intro-grid">
              <h2>
                Consistency is
                <br />
                <span>the program.</span>
              </h2>
              <div>
                <p className="lead">
                  The best plan is one you can sustain. Reach out to our coaching desk to pick the training track and
                  membership tier aligned with your goals.
                </p>
                <Link className="button button-dark" to="/contact">
                  Find your fit <span>↗</span>
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </RouteLayout>
  )
}

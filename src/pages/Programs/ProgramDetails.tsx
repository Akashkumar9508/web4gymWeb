import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ErrorState, LoadingState, NotFoundState } from '@/components/data-state'
import { RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { programsService } from '@/services/programsService'
import { trainersService } from '@/services/trainersService'

export default function ProgramDetails() {
  const { config } = useSiteConfig()
  const { slug = '' } = useParams()

  const { data, loading, error, reload } = useAsyncData(async () => {
    const [program, related] = await Promise.all([
      programsService.getBySlug(slug),
      programsService.getRelated(slug, 3),
    ])
    const trainers = program
      ? await trainersService.getByIds(program.relatedTrainerIds)
      : []
    return { program: program ?? null, related, trainers }
  }, [slug])

  const program = data?.program ?? null
  const trainers = data?.trainers ?? []
  const related = data?.related ?? []

  usePageMeta(
    program
      ? `${program.name} | Programs | ${config.brand.name}`
      : `Program Details | ${config.brand.name}`,
    program ? program.shortDescription : config.pageMeta.programs.description,
    config.seo.keywords,
  )

  return (
    <RouteLayout ready={!loading} animationKey={`${slug}-${loading ? 'loading' : 'ready'}`}>
      {loading && <LoadingState label="Loading program details..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !program && (
        <NotFoundState resourceName="Program" backTo="/programs" backLabel="Back to Programs" />
      )}

      {!loading && !error && program && (
        <>
          <section className="detail-hero section-dark">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Programs', to: '/programs' },
                { label: program.name },
              ]}
            />
            <div className="detail-hero-grid">
              <div className="detail-gallery">
                <div className="detail-main-image">
                  <img src={program.image} alt={program.imageAlt} />
                </div>
              </div>

              <div className="detail-summary">
                <div className="detail-meta-tags">
                  <span className="detail-badge">{program.category}</span>
                  <span className="detail-badge detail-badge--outline">{program.difficultyLevel}</span>
                  <span className="detail-badge detail-badge--outline">{program.duration}</span>
                </div>
                <h1>{program.name}</h1>
                <p className="detail-lead">{program.description}</p>

                <div className="detail-program-meta">
                  <div>
                    <small>Target Audience</small>
                    <p>{program.targetAudience}</p>
                  </div>
                  <div>
                    <small>Training Approach</small>
                    <p>{program.trainingApproach}</p>
                  </div>
                </div>

                <div className="contact-actions">
                  <Link className="button button-primary" to="/contact">
                    {program.ctaText} <span>↗</span>
                  </Link>
                  <Link className="button button-outline" to="/programs">
                    ← Back to Programs
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="detail-body section-light">
            <div className="detail-specs-grid">
              <article className="detail-panel">
                <div className="section-tag">01 / Program objectives</div>
                <h2>What you will build</h2>
                <ul className="detail-list">
                  {program.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">02 / Key benefits</div>
                <h2>Program outcomes</h2>
                <ul className="detail-list">
                  {program.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {trainers.length > 0 && (
            <section className="experience section-dark">
              <div className="section-heading">
                <div>
                  <div className="section-tag">03 / Related coaches</div>
                  <h2>
                    Guided by <em>coaches.</em>
                  </h2>
                </div>
                <p>Sample trainer profiles associated with {program.name} (replace with client coach bios).</p>
              </div>
              <div className="feature-grid feature-grid--trainers">
                {trainers.map((trainer) => (
                  <article className="feature-card" key={trainer.id}>
                    <img src={trainer.image} alt={trainer.alt} loading="lazy" decoding="async" />
                    <div>
                      <span>{trainer.role}</span>
                      <h3>{trainer.name}</h3>
                      <p>{trainer.specialty}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="programs section-brand">
              <div className="section-heading">
                <div>
                  <div className="section-tag">04 / Other programs</div>
                  <h2>
                    Explore more <em>paths.</em>
                  </h2>
                </div>
                <p>Continue comparing our structured training tracks.</p>
              </div>
              <div className="program-list">
                {related.map((rel, index) => (
                  <Link key={rel.id} to={`/programs/${rel.slug}`}>
                    <article>
                      <span>0{index + 1}</span>
                      <div>
                        <h3>
                          {rel.name} ({rel.difficultyLevel})
                        </h3>
                        <p>{rel.shortDescription}</p>
                      </div>
                      <b>↗</b>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </RouteLayout>
  )
}

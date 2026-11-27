import { ErrorState, LoadingState } from '@/components/data-state'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { trainersService } from '@/services/trainersService'

export default function AboutPage() {
  const { config } = useSiteConfig()
  const { brand, images, pageMeta, seo, stats } = config
  usePageMeta(pageMeta.about.title, pageMeta.about.description, seo.keywords)

  const { data: trainers, loading, error, reload } = useAsyncData(
    () => trainersService.getAll(),
    [],
  )

  return (
    <RouteLayout ready={!loading} animationKey={loading ? 'loading' : 'loaded'}>
      <RouteHero
        eyebrow={`About ${brand.name}`}
        title="Built for"
        emphasis="your next level."
        copy={`${brand.name} is a modern white-label fitness environment in Your City, designed to make consistent training feel natural.`}
        image={images.aboutHero}
      />

      <section className="intro section-light">
        <div className="section-tag">01 / The philosophy</div>
        <div className="intro-grid">
          <h2>
            A gym should make you <span>want to show up.</span>
          </h2>
          <div>
            <p className="lead">
              We believe progress starts with the right space. That means dependable equipment, thoughtful layout,
              welcoming coaching, and an environment built around sustainable habits.
            </p>
            <p className="lead">
              From a member’s very first session to peak athletic training, {brand.name} provides a complete framework
              ready to customize for any fitness brand.
            </p>
          </div>
        </div>
      </section>

      <section className="equipment section-light section-light--alt">
        <div className="equipment-copy">
          <div className="section-tag">02 / Our standard</div>
          <h2>
            Details make
            <br />
            <span>the difference.</span>
          </h2>
          <p>
            Balanced lighting, dedicated training zones, and commercial-grade equipment create a focused environment
            for beginners, strength athletes, and group class members alike.
          </p>
        </div>
        <div className="equipment-image">
          <img
            src={images.aboutStandard}
            alt="Free weights and dumbbell racks inside the studio"
            width={900}
            height={1100}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="stats-section section-brand">
        <div className="stats-header">
          <div>
            <div className="section-tag">03 / Sample metrics</div>
            <h2>
              Built for <em>measurable</em> results.
            </h2>
          </div>
          <span className="stats-notice">{stats.notice}</span>
        </div>
        <div className="stats-grid">
          {stats.items.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <h3>{stat.label}</h3>
              <p>{stat.caption}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-dark">
        <div className="section-heading">
          <div>
            <div className="section-tag">04 / Coaching team</div>
            <h2>
              Guided by <em>professionals.</em>
            </h2>
          </div>
          <p>Replace these sample trainer cards with your client’s certified coaches and biographies.</p>
        </div>

        {loading && <LoadingState label="Loading coaching profiles..." />}
        {error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && trainers && (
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
        )}
      </section>
    </RouteLayout>
  )
}

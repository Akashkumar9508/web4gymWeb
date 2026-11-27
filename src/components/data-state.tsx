import { Link } from 'react-router-dom'

export function LoadingState({ label = 'Loading content...' }: { label?: string }) {
  return (
    <section className="state-section section-dark" role="status" aria-live="polite">
      <div className="state-box">
        <span className="state-eyebrow">Please wait</span>
        <h2>{label}</h2>
        <div className="state-skeleton-grid" aria-hidden="true">
          <div className="state-skeleton" />
          <div className="state-skeleton" />
          <div className="state-skeleton" />
        </div>
      </div>
    </section>
  )
}

export function ErrorState({
  title = 'Unable to load content',
  message,
  onRetry,
}: {
  title?: string
  message: string
  onRetry?: () => void
}) {
  return (
    <section className="state-section section-dark" role="alert">
      <div className="state-box">
        <span className="state-eyebrow">Connection issue</span>
        <h2>{title}</h2>
        <p>{message}</p>
        {onRetry && (
          <div className="contact-actions">
            <button type="button" className="button button-primary" onClick={onRetry}>
              Try again <span>↗</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export function EmptyState({
  title = 'No matching items found',
  description = 'Try selecting another category or clearing your active filter.',
  actionLabel = 'Reset filters',
  onAction,
}: {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="empty-state" role="status">
      <h3>{title}</h3>
      <p>{description}</p>
      {onAction && (
        <button type="button" className="button button-primary" onClick={onAction}>
          {actionLabel} <span>↗</span>
        </button>
      )}
    </div>
  )
}

export function NotFoundState({
  resourceName = 'Item',
  backTo,
  backLabel,
}: {
  resourceName?: string
  backTo: string
  backLabel: string
}) {
  return (
    <section className="state-section state-section--not-found section-dark">
      <div className="state-box">
        <span className="state-eyebrow">404 / Not Found</span>
        <h2>{resourceName} not found.</h2>
        <p>
          The requested {resourceName.toLowerCase()} could not be located or may have been updated in the catalog.
        </p>
        <div className="contact-actions">
          <Link className="button button-primary" to={backTo}>
            {backLabel} <span>↗</span>
          </Link>
          <Link className="button button-outline" to="/">
            Back to Home <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

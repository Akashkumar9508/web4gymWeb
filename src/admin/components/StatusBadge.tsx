export type BadgeTone = 'success' | 'muted' | 'accent' | 'info' | 'warning'

export function StatusBadge({
  label,
  tone = 'muted',
}: {
  label: string
  tone?: BadgeTone
}) {
  return <span className={`admin-badge admin-badge--${tone}`}>{label}</span>
}

export function VisibilityBadge({ visible }: { visible?: boolean }) {
  const isVisible = visible !== false
  return (
    <StatusBadge
      label={isVisible ? 'Published' : 'Hidden'}
      tone={isVisible ? 'success' : 'muted'}
    />
  )
}

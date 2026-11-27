import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface StatCardProps {
  label: string
  value: number | string
  meta?: string
  icon: ReactNode
  to?: string
}

export function StatCard({ label, value, meta, icon, to }: StatCardProps) {
  const inner = (
    <>
      <div className="admin-stat-head">
        <span className="admin-stat-label">{label}</span>
        <span className="admin-stat-icon" aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="admin-stat-value">{value}</div>
      {meta && <p className="admin-stat-meta">{meta}</p>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className="admin-stat-card admin-stat-card--interactive">
        {inner}
      </Link>
    )
  }

  return <div className="admin-stat-card">{inner}</div>
}

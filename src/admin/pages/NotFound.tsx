import { Link } from 'react-router-dom'

export default function AdminNotFound() {
  return (
    <div className="admin-card admin-empty">
      <span className="admin-badge admin-badge--warning">404</span>
      <h1>Admin page not found</h1>
      <p>The admin route you entered does not exist or may have moved.</p>
      <div className="admin-empty-actions">
        <Link to="/admin" className="admin-btn admin-btn--primary">
          Return to Dashboard
        </Link>
        <Link to="/" className="admin-btn admin-btn--secondary">
          View Public Website
        </Link>
      </div>
    </div>
  )
}

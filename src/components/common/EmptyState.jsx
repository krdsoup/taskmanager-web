import './EmptyState.css';

export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        {icon || (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="16" width="48" height="36" rx="4" stroke="#C1C7D0" strokeWidth="2" />
            <path d="M8 24h48" stroke="#C1C7D0" strokeWidth="2" />
            <rect x="20" y="32" width="24" height="4" rx="2" fill="#DFE1E6" />
            <rect x="24" y="40" width="16" height="4" rx="2" fill="#DFE1E6" />
          </svg>
        )}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-description">{description}</p>}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}

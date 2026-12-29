import {
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Info,
} from 'lucide-react';

export function PageLoader({ message = 'Loading...' }) {
  return (
    <div className="page-loader" role="status">
      <LoaderCircle className="spin" size={28} />
      <p>{message}</p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="alert alert-error" role="alert">
      <AlertCircle size={18} />
      <span>{message}</span>

      {onRetry && (
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export function SuccessMessage({ message }) {
  if (!message) return null;

  return (
    <div className="alert alert-success" role="status">
      <CheckCircle2 size={18} />
      <span>{message}</span>
    </div>
  );
}

export function InfoMessage({ message }) {
  if (!message) return null;

  return (
    <div className="alert alert-info" role="status">
      <Info size={18} />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({
  title = 'No data available',
  description = 'There is nothing to display here yet.',
  icon: Icon = Info,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={28} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export function StatusBadge({ status }) {
  const normalized = String(status ?? '').trim().toLowerCase();

  let className = 'status-badge';

  if (
    normalized.includes('phishing') ||
    normalized.includes('malicious') ||
    normalized.includes('high')
  ) {
    className += ' status-danger';
  } else if (
    normalized.includes('legitimate') ||
    normalized.includes('safe') ||
    normalized.includes('low')
  ) {
    className += ' status-safe';
  } else if (
    normalized.includes('medium') ||
    normalized.includes('suspicious')
  ) {
    className += ' status-warning';
  }

  return (
    <span className={className}>
      {status || 'Unknown'}
    </span>
  );
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'blue',
}) {
  return (
    <article className={`stat-card stat-${color}`}>
      <div className="stat-card-top">
        <span>{title}</span>

        {Icon && (
          <div className="stat-card-icon">
            <Icon size={20} />
          </div>
        )}
      </div>

      <strong className="stat-card-value">
        {value ?? '—'}
      </strong>

      {subtitle && (
        <p className="stat-card-subtitle">
          {subtitle}
        </p>
      )}
    </article>
  );
}
import { useLanguage } from '../context/LanguageContext';

const badgeStyles = {
  Pending: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  Submitted: 'bg-info-subtle text-info-emphasis border border-info-subtle',
  'Under Review': 'bg-primary-subtle text-primary-emphasis border border-primary-subtle',
  'In Progress': 'bg-primary-subtle text-primary-emphasis border border-primary-subtle',
  Resolved: 'bg-success-subtle text-success-emphasis border border-success-subtle',
  Closed: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
  Rejected: 'bg-danger-subtle text-danger-emphasis border border-danger-subtle',
  Low: 'bg-light text-secondary border',
  Medium: 'bg-warning-subtle text-warning-emphasis border',
  High: 'bg-danger-subtle text-danger-emphasis border',
  Critical: 'bg-danger text-white',
};

export default function StatusBadge({ value }) {
  const { labelStatus } = useLanguage();
  const cls = badgeStyles[value] || 'bg-secondary-subtle text-secondary-emphasis';
  return <span className={`badge rounded-pill px-3 py-2 fw-semibold ${cls}`}>{labelStatus(value)}</span>;
}

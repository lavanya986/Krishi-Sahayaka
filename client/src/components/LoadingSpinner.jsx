import { useLanguage } from '../context/LanguageContext';

export default function LoadingSpinner({ text }) {
  const { t } = useLanguage();
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-muted">
      <div className="spinner-border text-success mb-3" role="status" aria-hidden="true" />
      <p className="mb-0 fw-medium">{text || t.common.loading}</p>
    </div>
  );
}

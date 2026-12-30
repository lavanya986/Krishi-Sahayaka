import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const COMPLAINT_CATEGORIES = [
  'Crop Damage',
  'Irrigation Problems',
  'Fertilizer Availability',
  'Seed Quality',
];

export default function ComplaintsPage() {
  const { lang, t, labelCategory } = useLanguage();
  const { user } = useAuth();
  const [crops, setCrops] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const defaultLoc = [user?.village, user?.taluk, user?.district].filter(Boolean).join(', ');
  const [form, setForm] = useState({
    category: COMPLAINT_CATEGORIES[0],
    crop: '',
    cropNameOther: '',
    title: '',
    description: '',
    location: defaultLoc,
    urgency: 'Medium',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [cropsRes, compRes] = await Promise.all([
        api.get('/crops'),
        api.get('/complaints/my', {
          params: statusFilter !== 'All' ? { status: statusFilter } : {},
        }),
      ]);
      setCrops(cropsRes.data.data || []);
      setComplaints(compRes.data.data || []);
    } catch (err) {
      setFeedback({ type: 'danger', message: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, t.common.errorGeneric]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', message: '' });
    try {
      await api.post('/complaints', {
        ...form,
        crop: form.crop || null,
      });
      setForm({
        category: COMPLAINT_CATEGORIES[0],
        crop: '',
        cropNameOther: '',
        title: '',
        description: '',
        location: defaultLoc,
        urgency: 'Medium',
      });
      setFeedback({ type: 'success', message: t.complaints.successMsg });
      loadData();
    } catch (err) {
      setFeedback({ type: 'danger', message: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="ks-page-header mb-4">
        <h2 className="fw-bold mb-1">
          <i className="bi bi-exclamation-triangle me-2" />
          {t.complaints.title}
        </h2>
        <p className="mb-0 opacity-90">{t.complaints.subtitle}</p>
      </div>

      {feedback.message && (
        <div className={`alert alert-${feedback.type} alert-dismissible fade show`}>
          {feedback.message}
          <button type="button" className="btn-close" onClick={() => setFeedback({ type: '', message: '' })} />
        </div>
      )}

      <div className="row g-4">
        {/* Complaint Form */}
        <div className="col-lg-5">
          <div className="ks-card p-4">
            <h5 className="fw-bold text-success-emphasis mb-3">{t.complaints.formTitle}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">{t.complaints.categoryLabel} *</label>
                <select
                  className="form-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  required
                >
                  {COMPLAINT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{labelCategory('complaint', cat)}</option>
                  ))}
                </select>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-sm-7">
                  <label className="form-label">{t.common.crop}</label>
                  <select
                    className="form-select"
                    value={form.crop}
                    onChange={(e) => setForm({ ...form, crop: e.target.value })}
                  >
                    <option value="">— {t.common.optional} —</option>
                    {crops.map((crop) => (
                      <option key={crop._id} value={crop._id}>
                        {lang === 'kn' ? `${crop.nameKn} (${crop.nameEn})` : `${crop.nameEn} (${crop.nameKn})`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-sm-5">
                  <label className="form-label">{t.complaints.urgencyLabel}</label>
                  <select
                    className="form-select"
                    value={form.urgency}
                    onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                  >
                    <option value="Low">{t.statuses.Low}</option>
                    <option value="Medium">{t.statuses.Medium}</option>
                    <option value="High">{t.statuses.High}</option>
                    <option value="Critical">{t.statuses.Critical}</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">{t.complaints.titleLabel} *</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder={t.complaints.titlePlaceholder}
                  minLength={3}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">{t.complaints.locationLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">{t.complaints.descriptionLabel} *</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={t.complaints.descriptionPlaceholder}
                  minLength={10}
                  required
                />
              </div>

              <button type="submit" className="btn btn-ks-primary w-100 py-2" disabled={submitting}>
                {submitting ? (
                  <span className="spinner-border spinner-border-sm me-2" />
                ) : (
                  <i className="bi bi-flag me-2" />
                )}
                {t.complaints.submitBtn}
              </button>
            </form>
          </div>
        </div>

        {/* Complaint History */}
        <div className="col-lg-7">
          <div className="ks-card p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h5 className="fw-bold mb-0">{t.complaints.historyTitle}</h5>
              <select
                className="form-select form-select-sm w-auto"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">{t.common.all}</option>
                <option value="Submitted">{t.statuses.Submitted}</option>
                <option value="Under Review">{t.statuses['Under Review']}</option>
                <option value="In Progress">{t.statuses['In Progress']}</option>
                <option value="Resolved">{t.statuses.Resolved}</option>
                <option value="Rejected">{t.statuses.Rejected}</option>
              </select>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : complaints.length === 0 ? (
              <p className="text-muted small py-4 text-center mb-0">{t.dashboard.noComplaintsYet}</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {complaints.map((comp) => (
                  <div className="border rounded-3 p-3 bg-white" key={comp._id}>
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                      <div>
                        <h6 className="fw-bold mb-1">{comp.title}</h6>
                        <div className="small text-muted d-flex flex-wrap align-items-center gap-2">
                          <span className="badge bg-warning-subtle text-warning-emphasis">
                            {labelCategory('complaint', comp.category)}
                          </span>
                          <StatusBadge value={comp.urgency} />
                          {comp.location && (
                            <span>
                              <i className="bi bi-geo-alt me-1" />{comp.location}
                            </span>
                          )}
                          <span>• {new Date(comp.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <StatusBadge value={comp.status} />
                    </div>

                    <p className="small text-secondary mb-2">{comp.description}</p>

                    <div
                      className={`rounded-3 p-2 small ${
                        comp.resolutionNotes ? 'bg-success-subtle text-success-emphasis border border-success-subtle' : 'bg-light text-muted'
                      }`}
                    >
                      <strong>
                        <i className="bi bi-clipboard-check me-1" />
                        {t.complaints.resolutionNotes}:
                      </strong>{' '}
                      {comp.resolutionNotes || t.complaints.awaitingReview}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

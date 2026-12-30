import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const ASSISTANCE_CATEGORIES = [
  'Crop Disease & Pest Control',
  'Soil & Fertilizer Guidance',
  'Seed Selection',
  'Irrigation Advice',
  'Market & Storage Support',
  'Scheme Application Help',
  'General Farming Query',
];

export default function AssistancePage() {
  const { lang, t, labelCategory } = useLanguage();
  const [crops, setCrops] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const [form, setForm] = useState({
    category: ASSISTANCE_CATEGORIES[0],
    crop: '',
    cropNameOther: '',
    subject: '',
    description: '',
    priority: 'Medium',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [cropsRes, reqRes] = await Promise.all([
        api.get('/crops'),
        api.get('/assistance/my', {
          params: statusFilter !== 'All' ? { status: statusFilter } : {},
        }),
      ]);
      setCrops(cropsRes.data.data || []);
      setRequests(reqRes.data.data || []);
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
      await api.post('/assistance', {
        ...form,
        crop: form.crop || null,
      });
      setForm({
        category: ASSISTANCE_CATEGORIES[0],
        crop: '',
        cropNameOther: '',
        subject: '',
        description: '',
        priority: 'Medium',
      });
      setFeedback({ type: 'success', message: t.assistance.successMsg });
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
          <i className="bi bi-chat-dots me-2" />
          {t.assistance.title}
        </h2>
        <p className="mb-0 opacity-90">{t.assistance.subtitle}</p>
      </div>

      {feedback.message && (
        <div className={`alert alert-${feedback.type} alert-dismissible fade show`}>
          {feedback.message}
          <button type="button" className="btn-close" onClick={() => setFeedback({ type: '', message: '' })} />
        </div>
      )}

      <div className="row g-4">
        {/* Submit Form */}
        <div className="col-lg-5">
          <div className="ks-card p-4">
            <h5 className="fw-bold text-success-emphasis mb-3">{t.assistance.formTitle}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">{t.assistance.categoryLabel} *</label>
                <select
                  className="form-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  required
                >
                  {ASSISTANCE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{labelCategory('assistance', cat)}</option>
                  ))}
                </select>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-sm-7">
                  <label className="form-label">{t.assistance.cropLabel}</label>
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
                  <label className="form-label">{t.assistance.priorityLabel}</label>
                  <select
                    className="form-select"
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  >
                    <option value="Low">{t.statuses.Low}</option>
                    <option value="Medium">{t.statuses.Medium}</option>
                    <option value="High">{t.statuses.High}</option>
                  </select>
                </div>
              </div>

              {!form.crop && (
                <div className="mb-3">
                  <label className="form-label">{t.common.otherCrop}</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.cropNameOther}
                    onChange={(e) => setForm({ ...form, cropNameOther: e.target.value })}
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">{t.assistance.subjectLabel} *</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder={t.assistance.subjectPlaceholder}
                  minLength={3}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">{t.assistance.descriptionLabel} *</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={t.assistance.descriptionPlaceholder}
                  minLength={10}
                  required
                />
              </div>

              <button type="submit" className="btn btn-ks-primary w-100 py-2" disabled={submitting}>
                {submitting ? (
                  <span className="spinner-border spinner-border-sm me-2" />
                ) : (
                  <i className="bi bi-send me-2" />
                )}
                {t.assistance.submitBtn}
              </button>
            </form>
          </div>
        </div>

        {/* History */}
        <div className="col-lg-7">
          <div className="ks-card p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h5 className="fw-bold mb-0">{t.assistance.historyTitle}</h5>
              <select
                className="form-select form-select-sm w-auto"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">{t.common.all}</option>
                <option value="Pending">{t.statuses.Pending}</option>
                <option value="In Progress">{t.statuses['In Progress']}</option>
                <option value="Resolved">{t.statuses.Resolved}</option>
                <option value="Closed">{t.statuses.Closed}</option>
              </select>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : requests.length === 0 ? (
              <p className="text-muted small py-4 text-center mb-0">{t.dashboard.noRequestsYet}</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {requests.map((req) => (
                  <div className="border rounded-3 p-3 bg-white" key={req._id}>
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                      <div>
                        <h6 className="fw-bold mb-1">{req.subject}</h6>
                        <div className="small text-muted">
                          <span className="badge bg-light text-dark border me-2">
                            {labelCategory('assistance', req.category)}
                          </span>
                          {req.crop && (
                            <span className="me-2">
                              <i className="bi bi-tree text-success me-1" />
                              {lang === 'kn' ? req.crop.nameKn : req.crop.nameEn}
                            </span>
                          )}
                          {!req.crop && req.cropNameOther && <span className="me-2">{req.cropNameOther}</span>}
                          <span>• {new Date(req.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <StatusBadge value={req.status} />
                    </div>

                    <p className="small text-secondary mb-2">{req.description}</p>

                    <div
                      className={`rounded-3 p-2 small ${
                        req.adminResponse ? 'bg-success-subtle text-success-emphasis border border-success-subtle' : 'bg-light text-muted'
                      }`}
                    >
                      <strong>
                        <i className="bi bi-reply-all me-1" />
                        {t.assistance.adminResponse}:
                      </strong>{' '}
                      {req.adminResponse || t.assistance.awaitingResponse}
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

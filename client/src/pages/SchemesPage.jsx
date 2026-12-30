import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';

const LEVELS = ['All', 'Central Government', 'Karnataka State'];
const CATEGORIES = [
  'All',
  'Income Support',
  'Crop Insurance',
  'Credit & Loan',
  'Soil Health',
  'Irrigation',
  'Seeds & Inputs',
  'Other',
];

export default function SchemesPage() {
  const { lang, t, pick, labelCategory } = useLanguage();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [category, setCategory] = useState('All');

  const fetchSchemes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (level !== 'All') params.level = level;
      if (category !== 'All') params.category = category;
      const res = await api.get('/schemes', { params });
      setSchemes(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [search, level, category, t.common.errorGeneric]);

  useEffect(() => {
    const timer = setTimeout(fetchSchemes, 220);
    return () => clearTimeout(timer);
  }, [fetchSchemes]);

  return (
    <div className="container py-4">
      <div className="ks-page-header mb-4">
        <div className="d-flex align-items-center gap-3">
          <div className="ks-brand-icon" style={{ width: '50px', height: '50px' }}>
            <i className="bi bi-bank fs-4" />
          </div>
          <div>
            <h2 className="fw-bold mb-1">{t.schemes.title}</h2>
            <p className="mb-0 opacity-90">{t.schemes.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Clear Informational Disclaimer */}
      <div className="ks-disclaimer p-3 p-md-4 mb-4 d-flex gap-3 align-items-start">
        <i className="bi bi-shield-exclamation fs-3 text-warning-emphasis flex-shrink-0" />
        <div>
          <h6 className="fw-bold mb-1">{t.schemes.disclaimerTitle}</h6>
          <p className="small mb-0">{t.schemes.disclaimerBody}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="ks-card p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label className="form-label">{t.common.search}</label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search text-success" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder={t.schemes.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-4">
            <label className="form-label">{t.schemes.level}</label>
            <select className="form-select" value={level} onChange={(e) => setLevel(e.target.value)}>
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === 'All' ? t.common.all : labelCategory('level', lv)}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label">{t.common.category}</label>
            <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? t.common.all : labelCategory('scheme', cat)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <LoadingSpinner />
      ) : schemes.length === 0 ? (
        <div className="ks-card p-5 text-center text-muted">{t.common.noData}</div>
      ) : (
        <div className="row g-4">
          {schemes.map((scheme) => {
            const docs = scheme.requiredDocuments?.[lang]?.length
              ? scheme.requiredDocuments[lang]
              : scheme.requiredDocuments?.en || [];

            return (
              <div className="col-lg-6" key={scheme._id}>
                <div className="ks-card p-4 h-100 d-flex flex-column">
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-success-subtle text-success-emphasis rounded-pill px-3 py-1">
                        {labelCategory('level', scheme.level)}
                      </span>
                      <span className="badge bg-light text-dark border rounded-pill px-3 py-1">
                        {labelCategory('scheme', scheme.category)}
                      </span>
                    </div>
                    <span className="badge bg-warning-subtle text-warning-emphasis rounded-pill px-2 py-1">
                      <i className="bi bi-info-circle me-1" />
                      {t.schemes.infoOnlyBadge}
                    </span>
                  </div>

                  <h5 className="fw-bold text-success-emphasis mt-2 mb-2">{pick(scheme.name)}</h5>
                  <p className="small text-muted mb-3">{pick(scheme.description)}</p>

                  <div className="ks-crop-detail-item mb-3 flex-grow-0">
                    <div className="small mb-2">
                      <strong className="text-dark">
                        <i className="bi bi-person-check text-success me-1" />
                        {t.schemes.eligibility}:
                      </strong>{' '}
                      {pick(scheme.eligibility)}
                    </div>
                    <div className="small mb-0">
                      <strong className="text-dark">
                        <i className="bi bi-gift text-warning-emphasis me-1" />
                        {t.schemes.benefits}:
                      </strong>{' '}
                      {pick(scheme.benefits)}
                    </div>
                  </div>

                  {docs.length > 0 && (
                    <div className="mb-3 flex-grow-1">
                      <h6 className="small fw-bold text-dark mb-2">
                        <i className="bi bi-file-earmark-text text-success me-1" />
                        {t.schemes.documents}:
                      </h6>
                      <ul className="small text-muted mb-0 ps-3">
                        {docs.map((doc) => (
                          <li key={doc}>{doc}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <span className="small text-success fw-semibold">
                      <i className="bi bi-patch-check-fill me-1" />
                      {t.schemes.verifiedBadge}
                    </span>
                    <a
                      href={scheme.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ks-primary btn-sm px-3"
                    >
                      {t.schemes.visitOfficial}
                      <i className="bi bi-box-arrow-up-right ms-2" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

export default function FarmerDashboard() {
  const { lang, t, labelCategory } = useLanguage();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/farmer')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.response?.data?.message || t.common.errorGeneric))
      .finally(() => setLoading(false));
  }, [t.common.errorGeneric]);

  if (loading) {
    return (
      <div className="container py-5">
        <LoadingSpinner />
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentRequests = data?.recentRequests || [];
  const recentComplaints = data?.recentComplaints || [];

  const cards = [
    { label: t.dashboard.totalRequests, value: stats.totalRequests ?? 0, icon: 'bi-chat-dots', color: 'ks-icon-blue' },
    { label: t.dashboard.pendingRequests, value: stats.pendingRequests ?? 0, icon: 'bi-hourglass-split', color: 'ks-icon-amber' },
    { label: t.dashboard.resolvedRequests, value: stats.resolvedRequests ?? 0, icon: 'bi-check-circle', color: 'ks-icon-green' },
    { label: t.dashboard.totalComplaints, value: stats.totalComplaints ?? 0, icon: 'bi-exclamation-triangle', color: 'ks-icon-red' },
  ];

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="ks-page-header mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <h2 className="fw-bold mb-1">
            {t.dashboard.greeting}, {user?.name}!
          </h2>
          <p className="mb-0 opacity-90">{t.dashboard.subtitle}</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/assistance" className="btn btn-ks-accent">
            <i className="bi bi-plus-circle me-1" /> {t.dashboard.newRequest}
          </Link>
          <Link to="/complaints" className="btn btn-light text-success fw-semibold rounded-3">
            <i className="bi bi-megaphone me-1" /> {t.dashboard.newComplaint}
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        {cards.map((card) => (
          <div className="col-6 col-lg-3" key={card.label}>
            <div className="ks-stat-card d-flex align-items-center gap-3">
              <div className={`ks-icon-box ${card.color}`}>
                <i className={`bi ${card.icon}`} />
              </div>
              <div>
                <div className="fs-3 fw-bold lh-1 mb-1">{card.value}</div>
                <div className="small text-muted fw-medium">{card.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="ks-card p-3 p-md-4 mb-4">
        <h6 className="fw-bold text-success-emphasis mb-3">{t.dashboard.quickActions}</h6>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/assistance" className="btn btn-ks-primary btn-sm px-3">
            <i className="bi bi-chat-dots me-1" /> {t.dashboard.newRequest}
          </Link>
          <Link to="/complaints" className="btn btn-ks-outline btn-sm px-3">
            <i className="bi bi-exclamation-circle me-1" /> {t.dashboard.newComplaint}
          </Link>
          <Link to="/crops" className="btn btn-outline-success btn-sm rounded-3 px-3">
            <i className="bi bi-tree me-1" /> {t.dashboard.browseCrops} ({stats.totalCrops ?? 0})
          </Link>
          <Link to="/schemes" className="btn btn-outline-success btn-sm rounded-3 px-3">
            <i className="bi bi-bank me-1" /> {t.dashboard.browseSchemes} ({stats.totalSchemes ?? 0})
          </Link>
          <Link to="/profile" className="btn btn-outline-secondary btn-sm rounded-3 px-3">
            <i className="bi bi-person-gear me-1" /> {t.nav.profile}
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {/* Recent Assistance Requests */}
        <div className="col-lg-6">
          <div className="ks-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">{t.dashboard.recentRequests}</h5>
              <Link to="/assistance" className="small fw-semibold text-success text-decoration-none">
                {t.dashboard.viewAll} →
              </Link>
            </div>
            {recentRequests.length === 0 ? (
              <p className="text-muted small mb-0">{t.dashboard.noRequestsYet}</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover ks-table mb-0">
                  <thead>
                    <tr>
                      <th>{t.assistance.subjectLabel}</th>
                      <th>{t.common.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRequests.map((req) => (
                      <tr key={req._id}>
                        <td>
                          <div className="fw-semibold">{req.subject}</div>
                          <small className="text-muted">
                            {labelCategory('assistance', req.category)}
                            {req.crop && ` • ${lang === 'kn' ? req.crop.nameKn : req.crop.nameEn}`}
                          </small>
                        </td>
                        <td><StatusBadge value={req.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="col-lg-6">
          <div className="ks-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">{t.dashboard.recentComplaints}</h5>
              <Link to="/complaints" className="small fw-semibold text-success text-decoration-none">
                {t.dashboard.viewAll} →
              </Link>
            </div>
            {recentComplaints.length === 0 ? (
              <p className="text-muted small mb-0">{t.dashboard.noComplaintsYet}</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover ks-table mb-0">
                  <thead>
                    <tr>
                      <th>{t.complaints.titleLabel}</th>
                      <th>{t.common.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentComplaints.map((comp) => (
                      <tr key={comp._id}>
                        <td>
                          <div className="fw-semibold">{comp.title}</div>
                          <small className="text-muted">
                            {labelCategory('complaint', comp.category)} •{' '}
                            {new Date(comp.createdAt).toLocaleDateString()}
                          </small>
                        </td>
                        <td><StatusBadge value={comp.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import AdminCropsManager from '../components/admin/AdminCropsManager';
import AdminSchemesManager from '../components/admin/AdminSchemesManager';
import AdminRequestsManager from '../components/admin/AdminRequestsManager';
import AdminComplaintsManager from '../components/admin/AdminComplaintsManager';

export default function AdminDashboard() {
  const { t, labelCategory } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [farmers, setFarmers] = useState([]);
  const [farmerSearch, setFarmerSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/dashboard/admin');
      setOverview(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [t.common.errorGeneric]);

  const loadFarmers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/users/farmers', {
        params: farmerSearch.trim() ? { search: farmerSearch.trim() } : {},
      });
      setFarmers(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [farmerSearch, t.common.errorGeneric]);

  useEffect(() => {
    if (activeTab === 'overview') loadOverview();
    if (activeTab === 'farmers') loadFarmers();
  }, [activeTab, loadOverview, loadFarmers]);

  const stats = overview?.stats || {};
  const statCards = [
    { label: t.admin.stats.farmers, value: stats.totalFarmers ?? 0, icon: 'bi-people', color: 'ks-icon-green' },
    { label: t.admin.stats.crops, value: stats.totalCrops ?? 0, icon: 'bi-tree', color: 'ks-icon-green' },
    { label: t.admin.stats.schemes, value: stats.totalSchemes ?? 0, icon: 'bi-bank', color: 'ks-icon-purple' },
    { label: t.admin.stats.pendingReq, value: stats.pendingRequests ?? 0, icon: 'bi-hourglass-split', color: 'ks-icon-amber' },
    { label: t.admin.stats.openComplaints, value: stats.openComplaints ?? 0, icon: 'bi-exclamation-triangle', color: 'ks-icon-red' },
    {
      label: t.admin.stats.resolvedTotal,
      value: (stats.resolvedRequests ?? 0) + (stats.resolvedComplaints ?? 0),
      icon: 'bi-check2-all',
      color: 'ks-icon-blue',
    },
  ];

  const tabs = [
    { id: 'overview', icon: 'bi-speedometer2', label: t.admin.tabs.overview },
    { id: 'farmers', icon: 'bi-people', label: t.admin.tabs.farmers },
    { id: 'crops', icon: 'bi-tree', label: t.admin.tabs.crops },
    { id: 'schemes', icon: 'bi-bank', label: t.admin.tabs.schemes },
    { id: 'assistance', icon: 'bi-chat-dots', label: t.admin.tabs.assistance },
    { id: 'complaints', icon: 'bi-exclamation-triangle', label: t.admin.tabs.complaints },
  ];

  return (
    <div className="container py-4">
      <div className="ks-page-header mb-4">
        <h2 className="fw-bold mb-1">
          <i className="bi bi-shield-check me-2" />
          {t.admin.title}
        </h2>
        <p className="mb-0 opacity-90">{t.admin.subtitle}</p>
      </div>

      {/* Tab Navigation */}
      <div className="ks-admin-nav mb-4 overflow-auto">
        <ul className="nav flex-nowrap gap-1">
          {tabs.map((tab) => (
            <li className="nav-item" key={tab.id}>
              <button
                type="button"
                className={`nav-link text-nowrap ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={`bi ${tab.icon}`} />
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Overview */}
      {activeTab === 'overview' && (
        loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="row g-3 mb-4">
              {statCards.map((c) => (
                <div className="col-6 col-md-4 col-lg-2" key={c.label}>
                  <div className="ks-stat-card text-center">
                    <div className={`ks-icon-box ${c.color} mx-auto mb-2`}>
                      <i className={`bi ${c.icon}`} />
                    </div>
                    <div className="fs-3 fw-bold lh-1 mb-1">{c.value}</div>
                    <div className="small text-muted fw-medium">{c.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="row g-4">
              <div className="col-lg-5">
                <div className="ks-card p-4 h-100">
                  <h5 className="fw-bold mb-3">{t.admin.complaintsByCategory}</h5>
                  {(overview?.complaintsByCategory || []).length === 0 ? (
                    <p className="text-muted small mb-0">{t.common.noData}</p>
                  ) : (
                    <div className="d-flex flex-column gap-3">
                      {overview.complaintsByCategory.map((item) => {
                        const total = stats.totalComplaints || 1;
                        const pct = Math.round((item.count / total) * 100);
                        return (
                          <div key={item._id}>
                            <div className="d-flex justify-content-between small fw-semibold mb-1">
                              <span>{labelCategory('complaint', item._id)}</span>
                              <span>{item.count} ({pct}%)</span>
                            </div>
                            <div className="progress" style={{ height: '10px' }}>
                              <div className="progress-bar bg-success" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="col-lg-7">
                <div className="ks-card p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">{t.dashboard.recentRequests}</h5>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-success fw-semibold p-0"
                      onClick={() => setActiveTab('assistance')}
                    >
                      {t.dashboard.viewAll} →
                    </button>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-hover ks-table mb-0">
                      <thead>
                        <tr>
                          <th>{t.common.farmer}</th>
                          <th>{t.assistance.subjectLabel}</th>
                          <th>{t.common.status}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(overview?.recentRequests || []).map((req) => (
                          <tr key={req._id}>
                            <td>
                              <div className="fw-semibold">{req.farmer?.name}</div>
                              <small className="text-muted">{req.farmer?.district}</small>
                            </td>
                            <td>{req.subject}</td>
                            <td><StatusBadge value={req.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        )
      )}

      {/* Registered Farmers */}
      {activeTab === 'farmers' && (
        <div className="ks-card p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h5 className="fw-bold mb-0">{t.admin.tabs.farmers} ({farmers.length})</h5>
            <input
              type="text"
              className="form-control form-control-sm"
              style={{ maxWidth: '280px' }}
              placeholder={`${t.common.search}...`}
              value={farmerSearch}
              onChange={(e) => setFarmerSearch(e.target.value)}
            />
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="table-responsive">
              <table className="table table-hover ks-table mb-0">
                <thead>
                  <tr>
                    <th>{t.common.farmer}</th>
                    <th>{t.common.phone}</th>
                    <th>{t.common.district}</th>
                    <th>{t.auth.farmSizeLabel}</th>
                    <th>Requests</th>
                    <th>Complaints</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map((f) => (
                    <tr key={f.id}>
                      <td>
                        <div className="fw-semibold">{f.name}</div>
                        <small className="text-muted">{f.email}</small>
                      </td>
                      <td>{f.phone}</td>
                      <td>
                        {f.district || '—'}
                        {f.village && <div className="small text-muted">{f.village}</div>}
                      </td>
                      <td>{f.farmSizeAcres || 0}</td>
                      <td><span className="badge bg-primary-subtle text-primary-emphasis">{f.requestCount}</span></td>
                      <td><span className="badge bg-danger-subtle text-danger-emphasis">{f.complaintCount}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'crops' && <AdminCropsManager />}
      {activeTab === 'schemes' && <AdminSchemesManager />}
      {activeTab === 'assistance' && <AdminRequestsManager />}
      {activeTab === 'complaints' && <AdminComplaintsManager />}
    </div>
  );
}

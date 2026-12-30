import { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../StatusBadge';
import LoadingSpinner from '../LoadingSpinner';

export default function AdminRequestsManager() {
  const { lang, t, labelCategory } = useLanguage();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeReq, setActiveReq] = useState(null);
  const [draft, setDraft] = useState({ status: 'In Progress', adminResponse: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });

  const loadRequests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/assistance', {
        params: statusFilter !== 'All' ? { status: statusFilter } : {},
      });
      setRequests(res.data.data || []);
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, t.common.errorGeneric]);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const openModal = (req) => {
    setActiveReq(req);
    setDraft({
      status: req.status,
      adminResponse: req.adminResponse || '',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/assistance/${activeReq._id}/respond`, draft);
      setActiveReq(null);
      setMsg({ type: 'success', text: 'Response saved and status updated.' });
      loadRequests();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  return (
    <div className="ks-card p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="fw-bold mb-0">{t.admin.tabs.assistance}</h5>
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

      {msg.text && <div className={`alert alert-${msg.type} py-2 small`}>{msg.text}</div>}

      {loading ? (
        <LoadingSpinner />
      ) : requests.length === 0 ? (
        <p className="text-muted text-center py-4 mb-0">{t.common.noData}</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover ks-table mb-0">
            <thead>
              <tr>
                <th>{t.common.farmer}</th>
                <th>{t.assistance.subjectLabel}</th>
                <th>{t.common.status}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req._id}>
                  <td>
                    <div className="fw-semibold">{req.farmer?.name || '—'}</div>
                    <small className="text-muted">{req.farmer?.district} • {req.farmer?.phone}</small>
                  </td>
                  <td>
                    <div className="fw-semibold">{req.subject}</div>
                    <small className="text-muted">
                      {labelCategory('assistance', req.category)}
                      {req.crop && ` • ${lang === 'kn' ? req.crop.nameKn : req.crop.nameEn}`}
                    </small>
                  </td>
                  <td><StatusBadge value={req.status} /></td>
                  <td>
                    <button type="button" className="btn btn-sm btn-ks-outline" onClick={() => openModal(req)}>
                      <i className="bi bi-reply me-1" /> {t.admin.respondBtn}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeReq && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setActiveReq(null)}>
          <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rounded-4 border-0 shadow">
              <form onSubmit={handleSave}>
                <div className="modal-header bg-success text-white rounded-top-4">
                  <h5 className="modal-title fw-bold">{activeReq.subject}</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setActiveReq(null)} />
                </div>
                <div className="modal-body p-4">
                  <div className="bg-light rounded-3 p-3 mb-3 small">
                    <div><strong>{t.common.farmer}:</strong> {activeReq.farmer?.name} ({activeReq.farmer?.phone})</div>
                    <div><strong>{t.common.category}:</strong> {labelCategory('assistance', activeReq.category)}</div>
                    <div className="mt-2"><strong>{t.assistance.descriptionLabel}:</strong> {activeReq.description}</div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">{t.common.status}</label>
                    <select className="form-select" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                      <option value="Pending">{t.statuses.Pending}</option>
                      <option value="In Progress">{t.statuses['In Progress']}</option>
                      <option value="Resolved">{t.statuses.Resolved}</option>
                      <option value="Closed">{t.statuses.Closed}</option>
                    </select>
                  </div>
                  <div className="mb-0">
                    <label className="form-label">{t.assistance.adminResponse}</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      value={draft.adminResponse}
                      onChange={(e) => setDraft({ ...draft, adminResponse: e.target.value })}
                      placeholder={t.admin.responsePlaceholder}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveReq(null)}>{t.common.cancel}</button>
                  <button type="submit" className="btn btn-ks-primary">{t.common.save}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

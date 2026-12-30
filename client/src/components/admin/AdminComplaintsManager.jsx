import { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../StatusBadge';
import LoadingSpinner from '../LoadingSpinner';

export default function AdminComplaintsManager() {
  const { t, labelCategory } = useLanguage();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeComp, setActiveComp] = useState(null);
  const [draft, setDraft] = useState({ status: 'Under Review', resolutionNotes: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/complaints', {
        params: statusFilter !== 'All' ? { status: statusFilter } : {},
      });
      setComplaints(res.data.data || []);
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, t.common.errorGeneric]);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  const openModal = (comp) => {
    setActiveComp(comp);
    setDraft({
      status: comp.status,
      resolutionNotes: comp.resolutionNotes || '',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/complaints/${activeComp._id}/status`, draft);
      setActiveComp(null);
      setMsg({ type: 'success', text: 'Complaint status updated.' });
      loadComplaints();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  return (
    <div className="ks-card p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="fw-bold mb-0">{t.admin.tabs.complaints}</h5>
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

      {msg.text && <div className={`alert alert-${msg.type} py-2 small`}>{msg.text}</div>}

      {loading ? (
        <LoadingSpinner />
      ) : complaints.length === 0 ? (
        <p className="text-muted text-center py-4 mb-0">{t.common.noData}</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover ks-table mb-0">
            <thead>
              <tr>
                <th>{t.common.farmer}</th>
                <th>{t.complaints.titleLabel}</th>
                <th>{t.complaints.urgencyLabel}</th>
                <th>{t.common.status}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((comp) => (
                <tr key={comp._id}>
                  <td>
                    <div className="fw-semibold">{comp.farmer?.name || '—'}</div>
                    <small className="text-muted">{comp.location || comp.farmer?.district}</small>
                  </td>
                  <td>
                    <div className="fw-semibold">{comp.title}</div>
                    <small className="text-muted">{labelCategory('complaint', comp.category)}</small>
                  </td>
                  <td><StatusBadge value={comp.urgency} /></td>
                  <td><StatusBadge value={comp.status} /></td>
                  <td>
                    <button type="button" className="btn btn-sm btn-ks-outline" onClick={() => openModal(comp)}>
                      <i className="bi bi-pencil-square me-1" /> {t.admin.respondBtn}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeComp && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setActiveComp(null)}>
          <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rounded-4 border-0 shadow">
              <form onSubmit={handleSave}>
                <div className="modal-header bg-success text-white rounded-top-4">
                  <h5 className="modal-title fw-bold">{activeComp.title}</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setActiveComp(null)} />
                </div>
                <div className="modal-body p-4">
                  <div className="bg-light rounded-3 p-3 mb-3 small">
                    <div><strong>{t.common.farmer}:</strong> {activeComp.farmer?.name} ({activeComp.farmer?.phone})</div>
                    <div><strong>{t.common.category}:</strong> {labelCategory('complaint', activeComp.category)}</div>
                    <div><strong>{t.complaints.locationLabel}:</strong> {activeComp.location || '—'}</div>
                    <div className="mt-2"><strong>{t.complaints.descriptionLabel}:</strong> {activeComp.description}</div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">{t.common.status}</label>
                    <select className="form-select" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                      <option value="Submitted">{t.statuses.Submitted}</option>
                      <option value="Under Review">{t.statuses['Under Review']}</option>
                      <option value="In Progress">{t.statuses['In Progress']}</option>
                      <option value="Resolved">{t.statuses.Resolved}</option>
                      <option value="Rejected">{t.statuses.Rejected}</option>
                    </select>
                  </div>
                  <div className="mb-0">
                    <label className="form-label">{t.complaints.resolutionNotes}</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      value={draft.resolutionNotes}
                      onChange={(e) => setDraft({ ...draft, resolutionNotes: e.target.value })}
                      placeholder={t.admin.notesPlaceholder}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveComp(null)}>{t.common.cancel}</button>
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

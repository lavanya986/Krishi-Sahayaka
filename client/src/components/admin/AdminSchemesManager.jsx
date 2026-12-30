import { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import LoadingSpinner from '../LoadingSpinner';

const EMPTY_SCHEME = {
  name: { en: '', kn: '' },
  shortCode: '',
  category: 'Income Support',
  level: 'Central Government',
  description: { en: '', kn: '' },
  eligibility: { en: '', kn: '' },
  benefits: { en: '', kn: '' },
  docsEnText: '',
  docsKnText: '',
  officialWebsite: 'https://',
  isVerifiedOfficial: true,
};

export default function AdminSchemesManager() {
  const { t, pick, labelCategory } = useLanguage();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SCHEME);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const loadSchemes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/schemes');
      setSchemes(res.data.data || []);
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setLoading(false);
    }
  }, [t.common.errorGeneric]);

  useEffect(() => {
    loadSchemes();
  }, [loadSchemes]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_SCHEME);
    setShowForm(true);
    setMsg({ type: '', text: '' });
  };

  const openEdit = (scheme) => {
    setEditingId(scheme._id);
    setForm({
      name: { ...scheme.name },
      shortCode: scheme.shortCode || '',
      category: scheme.category,
      level: scheme.level,
      description: { ...scheme.description },
      eligibility: { ...scheme.eligibility },
      benefits: { ...scheme.benefits },
      docsEnText: (scheme.requiredDocuments?.en || []).join(', '),
      docsKnText: (scheme.requiredDocuments?.kn || []).join(', '),
      officialWebsite: scheme.officialWebsite,
      isVerifiedOfficial: scheme.isVerifiedOfficial !== false,
    });
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      shortCode: form.shortCode,
      category: form.category,
      level: form.level,
      description: form.description,
      eligibility: form.eligibility,
      benefits: form.benefits,
      requiredDocuments: {
        en: form.docsEnText.split(',').map((d) => d.trim()).filter(Boolean),
        kn: form.docsKnText.split(',').map((d) => d.trim()).filter(Boolean),
      },
      officialWebsite: form.officialWebsite,
      isVerifiedOfficial: form.isVerifiedOfficial,
    };

    try {
      if (editingId) {
        await api.put(`/schemes/${editingId}`, payload);
      } else {
        await api.post('/schemes', payload);
      }
      setShowForm(false);
      setMsg({ type: 'success', text: editingId ? 'Scheme updated.' : 'Scheme added.' });
      loadSchemes();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await api.delete(`/schemes/${id}`);
      setMsg({ type: 'success', text: 'Scheme deleted.' });
      loadSchemes();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  const updateBi = (field, lng, value) => {
    setForm((prev) => ({ ...prev, [field]: { ...prev[field], [lng]: value } }));
  };

  return (
    <div className="ks-card p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="fw-bold mb-0">{t.admin.tabs.schemes}</h5>
        <button type="button" className="btn btn-ks-primary btn-sm" onClick={openAdd}>
          <i className="bi bi-plus-circle me-1" /> {t.admin.addScheme}
        </button>
      </div>

      {msg.text && <div className={`alert alert-${msg.type} py-2 small`}>{msg.text}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="border rounded-3 p-3 bg-light mb-4">
          <h6 className="fw-bold text-success mb-3">{editingId ? t.admin.editScheme : t.admin.addScheme}</h6>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Scheme Name (EN) *</label>
              <input className="form-control" value={form.name.en} onChange={(e) => updateBi('name', 'en', e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Scheme Name (KN) *</label>
              <input className="form-control" value={form.name.kn} onChange={(e) => updateBi('name', 'kn', e.target.value)} required />
            </div>

            <div className="col-md-3">
              <label className="form-label">Short Code</label>
              <input className="form-control" value={form.shortCode} onChange={(e) => setForm({ ...form, shortCode: e.target.value })} placeholder="PM-KISAN" />
            </div>
            <div className="col-md-3">
              <label className="form-label">{t.schemes.level}</label>
              <select className="form-select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                <option value="Central Government">{labelCategory('level', 'Central Government')}</option>
                <option value="Karnataka State">{labelCategory('level', 'Karnataka State')}</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">{t.common.category}</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {['Income Support', 'Crop Insurance', 'Credit & Loan', 'Irrigation', 'Soil Health', 'Seeds & Inputs', 'Other'].map((c) => (
                  <option key={c} value={c}>{labelCategory('scheme', c)}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">Official URL *</label>
              <input type="url" className="form-control" value={form.officialWebsite} onChange={(e) => setForm({ ...form, officialWebsite: e.target.value })} placeholder="https://example.gov.in" required />
            </div>

            {[
              ['description', 'Description'],
              ['eligibility', 'Eligibility'],
              ['benefits', 'Benefits'],
            ].map(([field, label]) => (
              <div className="col-12" key={field}>
                <div className="row g-2">
                  <div className="col-md-6">
                    <label className="form-label">{label} (EN) *</label>
                    <textarea rows="2" className="form-control" value={form[field].en} onChange={(e) => updateBi(field, 'en', e.target.value)} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">{label} (KN) *</label>
                    <textarea rows="2" className="form-control" value={form[field].kn} onChange={(e) => updateBi(field, 'kn', e.target.value)} required />
                  </div>
                </div>
              </div>
            ))}

            <div className="col-md-6">
              <label className="form-label">Required Documents (EN, comma-separated)</label>
              <input className="form-control" value={form.docsEnText} onChange={(e) => setForm({ ...form, docsEnText: e.target.value })} placeholder="Aadhaar Card, RTC / Pahani, Bank Passbook" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Required Documents (KN, comma-separated)</label>
              <input className="form-control" value={form.docsKnText} onChange={(e) => setForm({ ...form, docsKnText: e.target.value })} placeholder="ಆಧಾರ್ ಕಾರ್ಡ್, ಪಹಣಿ, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್" />
            </div>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-ks-primary btn-sm px-4">{t.common.save}</button>
            <button type="button" className="btn btn-secondary btn-sm px-3" onClick={() => setShowForm(false)}>{t.common.cancel}</button>
          </div>
        </form>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="table-responsive">
          <table className="table table-hover ks-table mb-0">
            <thead>
              <tr>
                <th>Scheme</th>
                <th>{t.schemes.level}</th>
                <th>Official Portal</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {schemes.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className="fw-semibold">{pick(s.name)}</div>
                    <small className="text-muted">{labelCategory('scheme', s.category)}</small>
                  </td>
                  <td>{labelCategory('level', s.level)}</td>
                  <td>
                    <a href={s.officialWebsite} target="_blank" rel="noopener noreferrer" className="small text-success fw-semibold">
                      {s.officialWebsite} <i className="bi bi-box-arrow-up-right" />
                    </a>
                  </td>
                  <td className="text-nowrap">
                    <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(s)}>
                      <i className="bi bi-pencil" /> {t.common.edit}
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s._id)}>
                      <i className="bi bi-trash" /> {t.common.delete}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

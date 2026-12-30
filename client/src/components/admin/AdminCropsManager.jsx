import { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import LoadingSpinner from '../LoadingSpinner';

const EMPTY_CROP = {
  nameEn: '',
  nameKn: '',
  category: 'Cereal',
  season: 'Kharif',
  durationDays: '',
  suitableDistrictsText: '',
  soilRequirements: { en: '', kn: '' },
  climateRequirements: { en: '', kn: '' },
  waterRequirements: { en: '', kn: '' },
  cultivationInfo: { en: '', kn: '' },
  harvestingInfo: { en: '', kn: '' },
  fertilizerTips: { en: '', kn: '' },
};

export default function AdminCropsManager() {
  const { t, labelCategory } = useLanguage();
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CROP);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const loadCrops = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/crops');
      setCrops(res.data.data || []);
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setLoading(false);
    }
  }, [t.common.errorGeneric]);

  useEffect(() => {
    loadCrops();
  }, [loadCrops]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_CROP);
    setShowForm(true);
    setMsg({ type: '', text: '' });
  };

  const openEdit = (crop) => {
    setEditingId(crop._id);
    setForm({
      nameEn: crop.nameEn,
      nameKn: crop.nameKn,
      category: crop.category,
      season: crop.season,
      durationDays: crop.durationDays || '',
      suitableDistrictsText: (crop.suitableDistricts || []).join(', '),
      soilRequirements: { ...crop.soilRequirements },
      climateRequirements: { ...crop.climateRequirements },
      waterRequirements: { ...crop.waterRequirements },
      cultivationInfo: { ...crop.cultivationInfo },
      harvestingInfo: { ...crop.harvestingInfo },
      fertilizerTips: { en: crop.fertilizerTips?.en || '', kn: crop.fertilizerTips?.kn || '' },
    });
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    const payload = {
      nameEn: form.nameEn,
      nameKn: form.nameKn,
      category: form.category,
      season: form.season,
      durationDays: form.durationDays,
      suitableDistricts: form.suitableDistrictsText
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
      soilRequirements: form.soilRequirements,
      climateRequirements: form.climateRequirements,
      waterRequirements: form.waterRequirements,
      cultivationInfo: form.cultivationInfo,
      harvestingInfo: form.harvestingInfo,
      fertilizerTips: form.fertilizerTips,
    };

    try {
      if (editingId) {
        await api.put(`/crops/${editingId}`, payload);
      } else {
        await api.post('/crops', payload);
      }
      setShowForm(false);
      setMsg({ type: 'success', text: editingId ? 'Crop updated.' : 'Crop added.' });
      loadCrops();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await api.delete(`/crops/${id}`);
      setMsg({ type: 'success', text: 'Crop deleted.' });
      loadCrops();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    }
  };

  const updateBilingual = (field, lng, val) => {
    setForm((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lng]: val },
    }));
  };

  return (
    <div className="ks-card p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="fw-bold mb-0">{t.admin.tabs.crops}</h5>
        <button type="button" className="btn btn-ks-primary btn-sm" onClick={openAdd}>
          <i className="bi bi-plus-circle me-1" /> {t.admin.addCrop}
        </button>
      </div>

      {msg.text && <div className={`alert alert-${msg.type} py-2 small`}>{msg.text}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="border rounded-3 p-3 bg-light mb-4">
          <h6 className="fw-bold text-success mb-3">{editingId ? t.admin.editCrop : t.admin.addCrop}</h6>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Name (English) *</label>
              <input className="form-control" value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Name (Kannada) *</label>
              <input className="form-control" value={form.nameKn} onChange={(e) => setForm({ ...form, nameKn: e.target.value })} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">{t.common.category}</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {['Cereal', 'Millet', 'Pulse', 'Commercial', 'Horticulture', 'Oilseed', 'Spice'].map((c) => (
                  <option key={c} value={c}>{labelCategory('crop', c)}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">{t.common.season}</label>
              <select className="form-select" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })}>
                {['Kharif', 'Rabi', 'Zaid', 'Year-round'].map((s) => (
                  <option key={s} value={s}>{labelCategory('season', s)}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Duration</label>
              <input className="form-control" value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: e.target.value })} placeholder="100–120 days" />
            </div>
            <div className="col-md-8">
              <label className="form-label">Suitable Districts (comma-separated)</label>
              <input className="form-control" value={form.suitableDistrictsText} onChange={(e) => setForm({ ...form, suitableDistrictsText: e.target.value })} placeholder="Mandya, Mysuru, Hassan" />
            </div>

            {[
              ['soilRequirements', 'Soil Requirements'],
              ['climateRequirements', 'Climate Requirements'],
              ['waterRequirements', 'Water Requirements'],
              ['cultivationInfo', 'Cultivation Info'],
              ['harvestingInfo', 'Harvesting Info'],
            ].map(([field, label]) => (
              <div className="col-12" key={field}>
                <div className="row g-2">
                  <div className="col-md-6">
                    <label className="form-label">{label} (EN) *</label>
                    <textarea rows="2" className="form-control" value={form[field].en} onChange={(e) => updateBilingual(field, 'en', e.target.value)} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">{label} (KN) *</label>
                    <textarea rows="2" className="form-control" value={form[field].kn} onChange={(e) => updateBilingual(field, 'kn', e.target.value)} required />
                  </div>
                </div>
              </div>
            ))}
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
                <th>Crop (EN / KN)</th>
                <th>{t.common.category}</th>
                <th>{t.common.season}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop) => (
                <tr key={crop._id}>
                  <td>
                    <div className="fw-semibold">{crop.nameEn}</div>
                    <small className="text-muted">{crop.nameKn}</small>
                  </td>
                  <td>{labelCategory('crop', crop.category)}</td>
                  <td>{labelCategory('season', crop.season)}</td>
                  <td className="text-nowrap">
                    <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(crop)}>
                      <i className="bi bi-pencil" /> {t.common.edit}
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(crop._id)}>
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

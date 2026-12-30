import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';

const CROP_CATEGORIES = ['All', 'Cereal', 'Millet', 'Pulse', 'Commercial', 'Horticulture', 'Oilseed', 'Spice'];
const SEASONS = ['All', 'Kharif', 'Rabi', 'Zaid', 'Year-round'];

export default function CropsPage() {
  const { lang, t, pick, labelCategory } = useLanguage();
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [season, setSeason] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState(null);

  const fetchCrops = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (season !== 'All') params.season = season;
      const res = await api.get('/crops', { params });
      setCrops(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [search, category, season, t.common.errorGeneric]);

  useEffect(() => {
    const timer = setTimeout(fetchCrops, 220);
    return () => clearTimeout(timer);
  }, [fetchCrops]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setSeason('All');
  };

  return (
    <div className="container py-4">
      <div className="ks-page-header mb-4">
        <div className="d-flex align-items-center gap-3">
          <div className="ks-brand-icon" style={{ width: '50px', height: '50px' }}>
            <i className="bi bi-tree fs-4" />
          </div>
          <div>
            <h2 className="fw-bold mb-1">{t.crops.title}</h2>
            <p className="mb-0 opacity-90">{t.crops.subtitle}</p>
          </div>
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
                placeholder={t.crops.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label">{t.common.category}</label>
            <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CROP_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? t.common.all : labelCategory('crop', cat)}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label">{t.common.season}</label>
            <select className="form-select" value={season} onChange={(e) => setSeason(e.target.value)}>
              {SEASONS.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? t.common.all : labelCategory('season', s)}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button type="button" className="btn btn-ks-outline w-100" onClick={resetFilters}>
              {t.common.resetFilters}
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <LoadingSpinner />
      ) : crops.length === 0 ? (
        <div className="ks-card p-5 text-center text-muted">
          <i className="bi bi-search fs-1 d-block mb-2 opacity-50" />
          <p className="mb-0">{t.common.noData}</p>
        </div>
      ) : (
        <>
          <p className="small text-muted fw-semibold mb-3">
            {t.crops.showing}: <span className="text-success">{crops.length}</span>
          </p>
          <div className="row g-4">
            {crops.map((crop) => (
              <div className="col-md-6 col-lg-4" key={crop._id}>
                <div className="ks-card ks-card-hover p-4 h-100 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div>
                      <h5 className="fw-bold mb-0 text-success-emphasis">
                        {lang === 'kn' ? crop.nameKn : crop.nameEn}
                      </h5>
                      <small className="text-muted">
                        {lang === 'kn' ? crop.nameEn : crop.nameKn}
                      </small>
                    </div>
                    <span className="badge bg-success-subtle text-success-emphasis rounded-pill px-3 py-2">
                      {labelCategory('crop', crop.category)}
                    </span>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-warning-subtle text-warning-emphasis">
                      <i className="bi bi-cloud-sun me-1" />
                      {labelCategory('season', crop.season)}
                    </span>
                    {crop.durationDays && (
                      <span className="badge bg-light text-dark border">
                        <i className="bi bi-clock me-1" />
                        {crop.durationDays}
                      </span>
                    )}
                  </div>

                  <p className="small text-muted mb-2">
                    <strong className="text-dark">{t.crops.soil}:</strong> {pick(crop.soilRequirements)}
                  </p>
                  <p className="small text-muted mb-3 flex-grow-1">
                    <strong className="text-dark">{t.crops.water}:</strong> {pick(crop.waterRequirements)}
                  </p>

                  <button
                    type="button"
                    className="btn btn-ks-outline w-100 mt-auto"
                    onClick={() => setSelectedCrop(crop)}
                  >
                    <i className="bi bi-book me-2" />
                    {t.common.viewDetails}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Crop Details Modal */}
      {selectedCrop && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
          onClick={() => setSelectedCrop(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header bg-success text-white rounded-top-4">
                <div>
                  <h5 className="modal-title fw-bold mb-0">
                    {lang === 'kn' ? selectedCrop.nameKn : selectedCrop.nameEn}
                  </h5>
                  <small className="opacity-75">
                    {lang === 'kn' ? selectedCrop.nameEn : selectedCrop.nameKn} •{' '}
                    {labelCategory('crop', selectedCrop.category)} •{' '}
                    {labelCategory('season', selectedCrop.season)}
                  </small>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedCrop(null)}
                />
              </div>
              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-layers me-2" />{t.crops.soil}
                      </h6>
                      <p className="small mb-0">{pick(selectedCrop.soilRequirements)}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-thermometer-sun me-2" />{t.crops.climate}
                      </h6>
                      <p className="small mb-0">{pick(selectedCrop.climateRequirements)}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-droplet me-2" />{t.crops.water}
                      </h6>
                      <p className="small mb-0">{pick(selectedCrop.waterRequirements)}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-clock me-2" />{t.crops.duration}
                      </h6>
                      <p className="small mb-0">{selectedCrop.durationDays || '—'}</p>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-seedling me-2" />{t.crops.cultivation}
                      </h6>
                      <p className="small mb-0">{pick(selectedCrop.cultivationInfo)}</p>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="ks-crop-detail-item">
                      <h6 className="fw-bold text-success mb-1">
                        <i className="bi bi-basket me-2" />{t.crops.harvesting}
                      </h6>
                      <p className="small mb-0">{pick(selectedCrop.harvestingInfo)}</p>
                    </div>
                  </div>
                  {(selectedCrop.fertilizerTips?.en || selectedCrop.fertilizerTips?.kn) && (
                    <div className="col-12">
                      <div className="ks-crop-detail-item">
                        <h6 className="fw-bold text-success mb-1">
                          <i className="bi bi-flask me-2" />{t.crops.fertilizer}
                        </h6>
                        <p className="small mb-0">{pick(selectedCrop.fertilizerTips)}</p>
                      </div>
                    </div>
                  )}
                  {selectedCrop.suitableDistricts?.length > 0 && (
                    <div className="col-12">
                      <h6 className="fw-bold text-success mb-2">{t.crops.districts}</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {selectedCrop.suitableDistricts.map((dist) => (
                          <span key={dist} className="badge bg-light text-dark border px-3 py-2">
                            <i className="bi bi-geo-alt me-1 text-success" />
                            {dist}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedCrop(null)}>
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

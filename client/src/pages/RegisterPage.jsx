import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { KARNATAKA_DISTRICTS } from '../i18n/translations';

export default function RegisterPage() {
  const { lang, t, setLang } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    village: '',
    taluk: '',
    district: 'Mandya',
    farmSizeAcres: '',
    primaryCrop: '',
    preferredLanguage: lang,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError(t.auth.passwordMismatch);
      return;
    }

    setSubmitting(true);
    try {
      const { confirmPassword, ...payload } = form;
      const newUser = await register(payload);
      setLang(newUser.preferredLanguage || lang);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-7">
          <div className="ks-card p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="ks-icon-box ks-icon-green mx-auto mb-3">
                <i className="bi bi-person-plus" />
              </div>
              <h2 className="fw-bold mb-1">{t.auth.registerTitle}</h2>
              <p className="text-muted small mb-0">{t.auth.registerSubtitle}</p>
            </div>

            {error && (
              <div className="alert alert-danger py-2 small d-flex align-items-center gap-2">
                <i className="bi bi-exclamation-circle-fill" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">{t.auth.fullNameLabel} *</label>
                  <input
                    name="name"
                    type="text"
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.phoneLabel} *</label>
                  <input
                    name="phone"
                    type="tel"
                    className="form-control"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="9845123456"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">{t.auth.emailLabel} *</label>
                  <input
                    name="email"
                    type="email"
                    className="form-control"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.common.language}</label>
                  <select
                    name="preferredLanguage"
                    className="form-select"
                    value={form.preferredLanguage}
                    onChange={handleChange}
                  >
                    <option value="en">{t.common.english}</option>
                    <option value="kn">{t.common.kannada}</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">{t.auth.passwordLabel} *</label>
                  <input
                    name="password"
                    type="password"
                    className="form-control"
                    value={form.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.confirmPasswordLabel} *</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    className="form-control"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">{t.auth.districtLabel}</label>
                  <select name="district" className="form-select" value={form.district} onChange={handleChange}>
                    {KARNATAKA_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">{t.auth.talukLabel}</label>
                  <input name="taluk" type="text" className="form-control" value={form.taluk} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">{t.auth.villageLabel}</label>
                  <input name="village" type="text" className="form-control" value={form.village} onChange={handleChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">{t.auth.farmSizeLabel}</label>
                  <input
                    name="farmSizeAcres"
                    type="number"
                    step="0.1"
                    min="0"
                    className="form-control"
                    value={form.farmSizeAcres}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.primaryCropLabel}</label>
                  <input
                    name="primaryCrop"
                    type="text"
                    className="form-control"
                    value={form.primaryCrop}
                    onChange={handleChange}
                    placeholder="Paddy / Ragi / ಭತ್ತ"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-ks-primary w-100 py-2 mt-4" disabled={submitting}>
                {submitting ? (
                  <span className="spinner-border spinner-border-sm me-2" />
                ) : (
                  <i className="bi bi-check2-circle me-2" />
                )}
                {t.auth.registerBtn}
              </button>
            </form>

            <div className="text-center mt-3">
              <Link to="/login" className="small fw-semibold text-success text-decoration-none">
                {t.auth.haveAccount}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

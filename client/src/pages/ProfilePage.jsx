import { useState } from 'react';
import api from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { KARNATAKA_DISTRICTS } from '../i18n/translations';

export default function ProfilePage() {
  const { t, setLang } = useLanguage();
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    village: user?.village || '',
    taluk: user?.taluk || '',
    district: user?.district || 'Mandya',
    farmSizeAcres: user?.farmSizeAcres ?? '',
    primaryCrop: user?.primaryCrop || '',
    preferredLanguage: user?.preferredLanguage || 'en',
  });
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileMsg({ type: '', text: '' });
    try {
      const res = await api.put('/auth/profile', form);
      refreshUser(res.data.user);
      setLang(res.data.user.preferredLanguage);
      setProfileMsg({ type: 'success', text: t.profile.updateSuccess });
    } catch (err) {
      setProfileMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setSavingPwd(true);
    setPwdMsg({ type: '', text: '' });
    try {
      await api.put('/auth/change-password', pwdForm);
      setPwdForm({ currentPassword: '', newPassword: '' });
      setPwdMsg({ type: 'success', text: t.profile.passwordSuccess });
    } catch (err) {
      setPwdMsg({ type: 'danger', text: err.response?.data?.message || t.common.errorGeneric });
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="ks-page-header mb-4">
        <h2 className="fw-bold mb-1">
          <i className="bi bi-person-circle me-2" />
          {t.profile.title}
        </h2>
        <p className="mb-0 opacity-90">{t.profile.subtitle}</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="ks-card p-4">
            <h5 className="fw-bold text-success-emphasis mb-3">{t.profile.personalInfo}</h5>
            {profileMsg.text && (
              <div className={`alert alert-${profileMsg.type} py-2 small`}>{profileMsg.text}</div>
            )}

            <form onSubmit={handleSaveProfile}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">{t.auth.fullNameLabel}</label>
                  <input
                    className="form-control"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.common.email}</label>
                  <input className="form-control bg-light" value={user?.email || ''} disabled />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.phoneLabel}</label>
                  <input
                    className="form-control"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.common.language}</label>
                  <select
                    className="form-select"
                    value={form.preferredLanguage}
                    onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                  >
                    <option value="en">{t.common.english}</option>
                    <option value="kn">{t.common.kannada}</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">{t.auth.districtLabel}</label>
                  <select
                    className="form-select"
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                  >
                    {KARNATAKA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">{t.auth.talukLabel}</label>
                  <input
                    className="form-control"
                    value={form.taluk}
                    onChange={(e) => setForm({ ...form, taluk: e.target.value })}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">{t.auth.villageLabel}</label>
                  <input
                    className="form-control"
                    value={form.village}
                    onChange={(e) => setForm({ ...form, village: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.farmSizeLabel}</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    className="form-control"
                    value={form.farmSizeAcres}
                    onChange={(e) => setForm({ ...form, farmSizeAcres: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.auth.primaryCropLabel}</label>
                  <input
                    className="form-control"
                    value={form.primaryCrop}
                    onChange={(e) => setForm({ ...form, primaryCrop: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-ks-primary mt-4 px-4" disabled={saving}>
                {saving && <span className="spinner-border spinner-border-sm me-2" />}
                {t.common.save}
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="ks-card p-4">
            <h5 className="fw-bold text-success-emphasis mb-3">{t.profile.changePassword}</h5>
            {pwdMsg.text && (
              <div className={`alert alert-${pwdMsg.type} py-2 small`}>{pwdMsg.text}</div>
            )}
            <form onSubmit={handlePasswordChange}>
              <div className="mb-3">
                <label className="form-label">{t.profile.currentPassword}</label>
                <input
                  type="password"
                  className="form-control"
                  value={pwdForm.currentPassword}
                  onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t.profile.newPassword}</label>
                <input
                  type="password"
                  className="form-control"
                  value={pwdForm.newPassword}
                  onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
                  minLength={6}
                  required
                />
              </div>
              <button type="submit" className="btn btn-ks-outline px-4" disabled={savingPwd}>
                {savingPwd && <span className="spinner-border spinner-border-sm me-2" />}
                {t.profile.updatePasswordBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
